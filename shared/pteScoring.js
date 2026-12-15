// PTE Academic Reading & Listening auto-scoring (deterministic, no LLM).
// SHARED FILE: keep byte-identical on the website (src/lib/exam/pteScoring.js) and the
// app (lib/exam/pteScoring.js). Item rules follow Pearson's PTE Academic Score Guide
// (speakeasy-exam-banks/specs/pte-format.md):
//   Fill in the Blanks (all three kinds) ... 1 per correct blank / correctly spelled word
//   Multiple choice, multiple answers ....... +1 each correct, -1 each wrong, minimum 0
//   Reorder Paragraphs ...................... 1 per correctly ordered adjacent pair
//   Highlight Incorrect Words ............... +1 each correct word, -1 each wrong, minimum 0
//   Write from Dictation .................... 1 per correct, correctly spelled word
//   MC single, Highlight Correct Summary, Select Missing Word ... 1 or 0
// Pearson does not publish how raw points become the 10–90 scale, so the section score
// here is an ESTIMATE: 10 + 80 × (points / available points), labelled as such in the UI.
// Schema of the items: ielts-exam-banks/pte/SCHEMA.md.

export const PTE_TYPE_LABELS = {
  "pte-rwfib": "Reading & Writing: Fill in the Blanks",
  "pte-mcma": "Multiple Choice, Multiple Answers",
  "pte-reorder": "Reorder Paragraphs",
  "pte-fib": "Reading: Fill in the Blanks",
  "pte-mcsa": "Multiple Choice, Single Answer",
  "pte-l-mcma": "Multiple Choice, Multiple Answers",
  "pte-l-fib": "Listening: Fill in the Blanks",
  "pte-hcs": "Highlight Correct Summary",
  "pte-l-mcsa": "Multiple Choice, Single Answer",
  "pte-smw": "Select Missing Word",
  "pte-hiw": "Highlight Incorrect Words",
  "pte-wfd": "Write from Dictation",
};

// One-line instructions in Pearson's style, shown above each item.
export const PTE_INSTRUCTIONS = {
  "pte-rwfib": "There are some words missing in the following text. Choose the best option for each gap.",
  "pte-mcma": "Read the text and answer the question. More than one response is correct. Wrong answers lose marks.",
  "pte-reorder": "The text boxes are in a random order. Put them in the correct order.",
  "pte-fib": "Some words are missing from the text. Drag a word from the box into each gap. There are more words than gaps.",
  "pte-mcsa": "Read the text and answer the question. Only one response is correct.",
  "pte-l-mcma": "Listen to the recording and answer the question. More than one response is correct. Wrong answers lose marks.",
  "pte-l-fib": "Listen to the recording and type the missing word in each gap.",
  "pte-hcs": "Listen to the recording, then choose the paragraph that best summarises it.",
  "pte-l-mcsa": "Listen to the recording and answer the question. Only one response is correct.",
  "pte-smw": "The recording ends with a beep in place of the last word or words. Choose the option that best completes it.",
  "pte-hiw": "The transcript differs from what the speaker says in some places. While you listen, tap the words that are different. Wrong taps lose marks.",
  "pte-wfd": "You will hear a sentence once. Type it exactly as you hear it.",
};

export const READING_TYPES = ["pte-rwfib", "pte-mcma", "pte-reorder", "pte-fib", "pte-mcsa"];
export const LISTENING_TYPES = ["pte-l-mcma", "pte-l-fib", "pte-hcs", "pte-l-mcsa", "pte-smw", "pte-hiw", "pte-wfd"];
export const isPteTest = (test) => !!test && test.exam === "pte" && Array.isArray(test.items);

// Words for blanks and dictation: case-insensitive, punctuation ignored; spelling must match.
export function normWord(w) {
  return String(w ?? "").toLowerCase().replace(/[“”"‘’`]/g, "'").replace(/[^a-z0-9'-]/g, "").replace(/^'+|'+$/g, "");
}
export function tokens(text) {
  return String(text || "").trim().split(/\s+/).filter(Boolean);
}
export function scriptText(item) {
  return (item.script || []).map((l) => l.text).join(" ");
}
// Indices of the transcript words that differ from what is said (Highlight Incorrect Words).
export function hiwWrongIndices(item) {
  const said = tokens(scriptText(item));
  const shown = tokens(item.shown);
  const out = [];
  shown.forEach((w, i) => { if (normWord(w) !== normWord(said[i])) out.push(i); });
  return out;
}
// Gap numbers in a "{1} … {2}" text, in order.
export function gapNumbers(text) {
  return [...String(text || "").matchAll(/\{(\d+)\}/g)].map((m) => Number(m[1]));
}
// Split "… {1} … {2} …" into [{text}|{gap:n}] parts for rendering.
export function gapParts(text) {
  const parts = [];
  const re = /\{(\d+)\}/g;
  let last = 0, m;
  const s = String(text || "");
  while ((m = re.exec(s))) {
    if (m.index > last) parts.push({ text: s.slice(last, m.index) });
    parts.push({ gap: Number(m[1]) });
    last = m.index + m[0].length;
  }
  if (last < s.length) parts.push({ text: s.slice(last) });
  return parts;
}

// Reorder: a stable shuffle per item (never the correct order), so a retake looks the same.
export function reorderStart(item) {
  const n = (item.paragraphs || []).length;
  let seed = 0;
  for (const ch of String(item.id || "")) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
  const idx = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) { seed = (seed * 1103515245 + 12345) >>> 0; const j = seed % (i + 1); [idx[i], idx[j]] = [idx[j], idx[i]]; }
  if (n > 1 && idx.every((v, i) => v === i)) idx.push(idx.shift());
  return idx;
}

// The maximum points an item is worth.
export function itemMax(item) {
  switch (item.type) {
    case "pte-rwfib": return (item.blanks || []).length;
    case "pte-fib": case "pte-l-fib": return gapNumbers(item.type === "pte-l-fib" ? item.transcript : item.text).length;
    case "pte-mcma": case "pte-l-mcma": return (item.answers || []).length;
    case "pte-reorder": return Math.max(0, (item.paragraphs || []).length - 1);
    case "pte-hiw": return hiwWrongIndices(item).length;
    case "pte-wfd": return tokens(item.sentence).length;
    default: return 1;
  }
}

// Score one item. `response` shapes:
//   blanks ({n: word}) for rwfib / fib / l-fib · string[] for mcma · number[] (paragraph indices
//   in the candidate's order) for reorder · number[] (token indices tapped) for hiw ·
//   string for mcsa / hcs / smw / wfd.
export function scorePteItem(item, response) {
  const max = itemMax(item);
  let points = 0;
  const detail = {};
  switch (item.type) {
    case "pte-rwfib": {
      const r = response || {};
      detail.blanks = (item.blanks || []).map((b) => { const ok = String(r[b.n] ?? "") === String(b.answer); if (ok) points++; return { n: b.n, user: r[b.n] ?? "", answer: b.answer, ok }; });
      break;
    }
    case "pte-fib": case "pte-l-fib": {
      const r = response || {};
      const answers = item.answers || {};
      const text = item.type === "pte-l-fib" ? item.transcript : item.text;
      detail.blanks = gapNumbers(text).map((n) => { const a = answers[String(n)]; const ok = !!a && normWord(r[n]) === normWord(a); if (ok) points++; return { n, user: r[n] ?? "", answer: a, ok }; });
      break;
    }
    case "pte-mcma": case "pte-l-mcma": {
      const chosen = Array.isArray(response) ? response : [];
      const right = new Set(item.answers || []);
      let p = 0;
      for (const c of chosen) p += right.has(c) ? 1 : -1;
      points = Math.max(0, p);
      detail.chosen = chosen;
      detail.answers = item.answers || [];
      break;
    }
    case "pte-reorder": {
      const order = Array.isArray(response) ? response : [];
      for (let i = 0; i + 1 < order.length; i++) if (order[i + 1] === order[i] + 1) points++;
      detail.order = order;
      break;
    }
    case "pte-hiw": {
      const tapped = Array.isArray(response) ? response : [];
      const wrong = new Set(hiwWrongIndices(item));
      let p = 0;
      for (const i of tapped) p += wrong.has(i) ? 1 : -1;
      points = Math.max(0, p);
      detail.tapped = tapped;
      detail.wrong = [...wrong];
      break;
    }
    case "pte-wfd": {
      // Each word of the sentence counts once if the candidate typed it, spelled correctly.
      const left = new Map();
      for (const w of tokens(response).map(normWord).filter(Boolean)) left.set(w, (left.get(w) || 0) + 1);
      detail.words = tokens(item.sentence).map((w) => { const k = normWord(w); const ok = (left.get(k) || 0) > 0; if (ok) { left.set(k, left.get(k) - 1); points++; } return { word: w, ok }; });
      break;
    }
    default: { // mcsa, l-mcsa, hcs, smw
      points = String(response ?? "") === String(item.answer) ? 1 : 0;
      detail.user = response ?? "";
      detail.answer = item.answer;
    }
  }
  points = Math.min(points, max);
  return { id: item.id, type: item.type, points, max, full: max > 0 && points === max, detail };
}

// 10–90 estimate from points earned out of points available.
export function pteScaled(points, max) {
  if (!max) return 10;
  return Math.max(10, Math.min(90, Math.round(10 + 80 * (points / max))));
}

// Pearson's published CEFR alignment for PTE Academic scores.
export function pteCefr(score) {
  if (typeof score !== "number") return null;
  return score >= 85 ? "C2" : score >= 76 ? "C1" : score >= 59 ? "B2" : score >= 43 ? "B1" : score >= 30 ? "A2" : "A1";
}

// Score a whole Reading or Listening test (or a mini / lesson slice of one).
export function scorePteTest(test, responses = {}) {
  const items = test?.items || [];
  const perItem = items.map((it) => scorePteItem(it, responses[it.id]));
  const raw = perItem.reduce((s, r) => s + r.points, 0);
  const max = perItem.reduce((s, r) => s + r.max, 0);
  const byType = {};
  for (const r of perItem) { const b = (byType[r.type] ||= { points: 0, max: 0, items: 0 }); b.points += r.points; b.max += r.max; b.items++; }
  const score = pteScaled(raw, max);
  return { exam: "pte", raw, total: max, max, band: score, score, cefr: pteCefr(score), mini: !!test?.mini, perItem, byType };
}

// Free sample: one item of each question type from the first test.
export function makePteMini(test) {
  if (!isPteTest(test)) return test;
  const seen = new Set();
  const items = test.items.filter((it) => (seen.has(it.type) ? false : (seen.add(it.type), true)));
  return { ...test, mini: true, items };
}

// A lesson test: the items of the given types from a test.
export function ptePracticeSlice(test, types) {
  if (!isPteTest(test) || !types) return null;
  const items = test.items.filter((it) => types.includes(it.type));
  return items.length ? { ...test, mini: true, lesson: true, items } : null;
}

// "62 / 90" style label.
export function pteScoreLabel(result) {
  return result ? `${Math.round(Number(result.score ?? result.band))} / 90` : "";
}
