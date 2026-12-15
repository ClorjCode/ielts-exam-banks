// Validate PTE bank files against pte/SCHEMA.md. Usage:
//   node scripts/validate-pte.mjs reading <file.json>   (array of tests, or one test object)
//   node scripts/validate-pte.mjs listening <file.json>
//   node scripts/validate-pte.mjs writing <file.json>   ({swt,essay,sst} — any subset)
import { readFileSync } from "fs";
const [kind, file] = process.argv.slice(2);
let data = JSON.parse(readFileSync(file, "utf8"));
const errs = [], warns = [];
const E = (id, m) => errs.push(`${id}: ${m}`), W = (id, m) => warns.push(`${id}: ${m}`);
const words = (s) => String(s || "").trim().split(/\s+/).filter(Boolean);
const gaps = (s) => [...String(s).matchAll(/\{(\d+)\}/g)].map((m) => +m[1]);
const seq = (a) => a.every((n, i) => n === i + 1);
const scriptText = (it) => (it.script || []).map((l) => l.text).join(" ");
const ids = new Set();
function common(it, needScript) {
  if (!it.id) E("?", "missing id"); else if (ids.has(it.id)) E(it.id, "duplicate id"); else ids.add(it.id);
  if (!it.explanation) W(it.id, "no explanation");
  if (needScript) {
    if (!Array.isArray(it.script) || !it.script.length) E(it.id, "no script");
    for (const l of it.script || []) { if (!l.speaker || !l.text) E(it.id, "script line needs speaker+text"); if (!it.cast?.[l.speaker]) E(it.id, `cast missing ${l.speaker}`); }
  }
}
const ORDER = {
  reading: [["pte-rwfib", 6], ["pte-mcma", 2], ["pte-reorder", 2], ["pte-fib", 5], ["pte-mcsa", 2]],
  listening: [["pte-l-mcma", 2], ["pte-l-fib", 2], ["pte-hcs", 2], ["pte-l-mcsa", 2], ["pte-smw", 1], ["pte-hiw", 2], ["pte-wfd", 3]],
};
function checkItem(it) {
  const T = it.type, id = it.id;
  const opt = (a) => Array.isArray(it.options) && it.options.includes(a);
  switch (T) {
    case "pte-rwfib": { const g = gaps(it.text); if (g.length < 4 || g.length > 5 || !seq(g)) E(id, `needs 4–5 gaps {1}.. got ${g}`); const n = words(it.text.replace(/\{\d+\}/g, "x")).length; if (n < 80 || n > 200) W(id, `text ${n} words (80–200)`);
      if (!Array.isArray(it.blanks) || it.blanks.length !== g.length) E(id, "blanks length ≠ gaps"); for (const b of it.blanks || []) { if (b.options?.length !== 4) E(id, `blank ${b.n} needs 4 options`); if (!b.options?.includes(b.answer)) E(id, `blank ${b.n} answer not in options`); } break; }
    case "pte-mcma": case "pte-l-mcma": { if (T === "pte-mcma") { const n = words(it.text).length; if (n < 150 || n > 350) W(id, `text ${n} words`); }
      if (!it.prompt) E(id, "no prompt"); if (!(it.options?.length >= 5 && it.options.length <= 7)) E(id, "5–7 options"); if (!(it.answers?.length >= 2 && it.answers.length <= 3)) E(id, "2–3 answers"); for (const a of it.answers || []) if (!opt(a)) E(id, `answer not in options: ${a}`); break; }
    case "pte-reorder": { const p = it.paragraphs || []; if (p.length < 4 || p.length > 5) E(id, "4–5 paragraphs"); const n = words(p.join(" ")).length; if (n > 130) W(id, `reorder ${n} words (≤110)`); break; }
    case "pte-fib": { const g = gaps(it.text); if (g.length < 3 || g.length > 5 || !seq(g)) E(id, `needs 3–5 gaps, got ${g}`); const n = words(it.text.replace(/\{\d+\}/g, "x")).length; if (n > 90) W(id, `text ${n} words (≤80)`);
      for (const k of g) { const a = it.answers?.[String(k)]; if (!a) E(id, `no answer ${k}`); else if (!it.bank?.includes(a)) E(id, `answer ${a} not in bank`); }
      if (!it.bank || it.bank.length < g.length + 3) E(id, "bank needs answers + ≥3 distractors"); break; }
    case "pte-mcsa": case "pte-l-mcsa": { if (!it.prompt) E(id, "no prompt"); if (it.options?.length !== 4) E(id, "4 options"); if (!opt(it.answer)) E(id, "answer not in options"); break; }
    case "pte-l-fib": { const g = gaps(it.transcript); if (g.length < 4 || g.length > 6 || !seq(g)) E(id, `needs 4–6 gaps got ${g}`);
      let re = it.transcript.replace(/[.*+?^${}()|[\]\\]/g, (c) => (c === "{" || c === "}" ? c : "\\" + c));
      const filled = it.transcript.replace(/\{(\d+)\}/g, (_, n) => it.answers?.[n] ?? "#");
      const norm = (s) => s.replace(/\s+/g, " ").trim();
      if (norm(filled) !== norm(scriptText(it))) E(id, "transcript with answers filled in ≠ script text verbatim"); break; }
    case "pte-hcs": { if (it.options?.length !== 4) E(id, "4 options"); if (!opt(it.answer)) E(id, "answer not in options"); break; }
    case "pte-smw": { const last = (it.script || []).at(-1)?.text?.trim() || ""; const m = String(it.missing || "").trim();
      if (!m || !last.replace(/[.!?]+$/, "").endsWith(m.replace(/[.!?]+$/, ""))) E(id, "missing must be the literal end of the last script line");
      if (!(it.options?.length >= 3 && it.options.length <= 5)) E(id, "3–5 options"); if (it.answer !== it.missing) E(id, "answer must equal missing"); if (!opt(it.answer)) E(id, "answer not in options"); break; }
    case "pte-hiw": { const a = words(scriptText(it)), s = words(it.shown); if (a.length !== s.length) { E(id, `token count said ${a.length} ≠ shown ${s.length}`); break; }
      const nrm = (w) => w.toLowerCase().replace(/[^a-z0-9'-]/g, ""); const d = a.filter((w, i) => nrm(w) !== nrm(s[i])).length; if (d < 4 || d > 7) E(id, `${d} differing words (need 4–7)`); break; }
    case "pte-wfd": { const n = words(it.sentence).length; if (n < 8 || n > 14) E(id, `${n} words (8–14)`); if ((it.script || []).length !== 1 || it.script[0].text.trim() !== String(it.sentence).trim()) E(id, "script must be one line equal to sentence"); break; }
    default: E(id, `unknown type ${T}`);
  }
}
if (kind === "writing") {
  for (const t of data.swt || []) { common(t); const n = words(t.text).length; if (n < 200 || n > 320) W(t.id, `swt text ${n} words`); const m = words(t.modelAnswer).length; if (m < 5 || m > 75 || (t.modelAnswer.match(/[.!?](\s|$)/g) || []).length > 1) E(t.id, `model must be ONE sentence 5–75 words (${m})`); }
  for (const t of data.essay || []) { common(t); if (!t.prompt) E(t.id, "no prompt"); const m = words(t.modelAnswer).length; if (m < 200 || m > 300) E(t.id, `model ${m} words (200–300)`); }
  for (const t of data.sst || []) { common(t, true); const n = words(scriptText(t)).length; if (n < 140 || n > 250) W(t.id, `sst script ${n} words`); const m = words(t.modelAnswer).length; if (m < 50 || m > 70) E(t.id, `model ${m} words (50–70)`); }
} else {
  const tests = Array.isArray(data) ? data : [data];
  for (const t of tests) {
    if (!t.id || t.exam !== "pte" || !Array.isArray(t.items)) { E(t.id || "?", "test needs id, exam:'pte', items[]"); continue; }
    const want = ORDER[kind].flatMap(([ty, n]) => Array(n).fill(ty)); const got = t.items.map((i) => i.type);
    if (want.join() !== got.join()) E(t.id, `item order/count wrong:\n   want ${want.join(",")}\n   got  ${got.join(",")}`);
    for (const it of t.items) { common(it, kind === "listening"); checkItem(it); }
  }
}
for (const w of warns) console.log("warn", w);
for (const e of errs) console.log("ERROR", e);
console.log(errs.length ? `FAIL ${errs.length} errors, ${warns.length} warnings` : `OK (${warns.length} warnings)`);
process.exit(errs.length ? 1 : 0);
