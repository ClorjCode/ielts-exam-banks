# PTE Academic banks — schema (SpeakEasy)

Official format + scoring reference: speakeasy-exam-banks/specs/pte-format.md (Pearson Score Guide).
All content ORIGINAL (never copied from Pearson or prep sites). British/Australian spelling. Exam-standard
difficulty: every item as hard as the real PTE Academic (aim at a 65–79 candidate being stretched).

## pte/reading/tests.json
`[ { "id": "pte-r-1", "exam": "pte", "title": "PTE Reading test 1", "items": [ ...17 items in this order... ] } ]`
Per test, in this order (Pearson part order): 6 × pte-rwfib, 2 × pte-mcma, 2 × pte-reorder, 5 × pte-fib, 2 × pte-mcsa.
Every item has: `id` (unique, e.g. "pte-r-1-03"), `type`, `explanation` (1–3 sentences: why the answer is right,
citing the text), and the fields below.

- **pte-rwfib** (Reading & Writing: Fill in the Blanks, dropdown). `text`: academic passage, 80–200 words, with 4–5 gaps
  written `{1}` `{2}` … in order. `blanks`: `[{ "n": 1, "options": [4 words], "answer": "word" }]`. Distractors are
  plausible but wrong on collocation / grammar / meaning (the real skill). Answer must be one of its options.
- **pte-mcma** (MC multiple answers). `text` (180–300 words), `prompt` (question), `options` (5–7 statements),
  `answers` (2–3 of the options, exact strings). Scoring +1 each correct, −1 each wrong chosen, min 0.
- **pte-reorder**. `paragraphs`: 4–5 short text boxes (whole ≤110 words) IN THE CORRECT ORDER. There must be exactly one
  defensible order, signalled by real cohesion (pronouns, articles, connectors, chronology). The app shuffles.
  Score = number of correct adjacent pairs.
- **pte-fib** (Reading: Fill in the Blanks, drag and drop). `text` 60–80 words with 3–5 gaps `{1}`…; `answers`:
  `{ "1": "word", ... }`; `bank`: all answers + 3 distractors (more words than gaps), each a single word.
- **pte-mcsa** (MC single). `text` (80–110 words), `prompt`, `options` (4), `answer` (exact option string).

## pte/listening/tests.json
`[ { "id": "pte-l-1", "exam": "pte", "title": "PTE Listening test 1", "items": [ ... ] } ]`
Per test, in this order: 2 × pte-l-mcma, 2 × pte-l-fib, 2 × pte-hcs, 2 × pte-l-mcsa, 1 × pte-smw, 2 × pte-hiw, 3 × pte-wfd.
(Summarize Spoken Text lives in pte/writing/tasks.json because it is a written, AI-scored task.)
Every item: `id`, `type`, `explanation`, `script`: `[{ "speaker": "Lecturer", "text": "..." }]` (what is heard; one
speaker for lectures; 2–3 for discussions/interviews) and `cast`: `{ "Lecturer": "female" | "male" }`.
Spoken scripts must sound like real unscripted academic talk (lecture, seminar, interview, radio talk), not written prose.
Target lengths (spoken at ~150 wpm): mcma 80–120 s (~200–300 words), fib 30–60 s (~80–150), hcs 30–90 s (~90–200),
mcsa 30–60 s, smw 20–70 s, hiw 15–50 s (~40–120), wfd 3–5 s (8–14 words, ONE sentence).

- **pte-l-mcma**: `prompt`, `options` (5–7), `answers` (2–3 exact strings).
- **pte-l-fib**: `transcript`: the script text VERBATIM (all lines joined with spaces) but with 4–6 single words
  replaced by `{1}`…; `answers`: `{ "1": "word" }` — each answer is the exact word from the script at that spot.
  Choose words that test spelling/hearing (academic vocab), not "the"/"and".
- **pte-hcs**: `options`: 4 paragraph summaries (40–60 words each); `answer` the exact correct one. Wrong ones
  misstate, overgeneralise or focus on a minor point.
- **pte-l-mcsa**: `prompt`, `options` (4), `answer`.
- **pte-smw**: `script` is the full recording INCLUDING the final words; `missing`: the final 1–4 words that the
  audio replaces with a beep (must be the literal end of the last script line); `options` 4–5; `answer` = missing.
- **pte-hiw**: `script` = what is SAID (one speaker). `shown`: the on-screen transcript with EXACTLY the same number
  of whitespace-separated tokens as the spoken text, identical except for 4–7 single words swapped for a plausible
  different word (e.g. said "rapidly" → shown "gradually"). Do not change punctuation positions.
- **pte-wfd**: `script` one line, one sentence of 8–14 words; `sentence` identical to that line's text.

## pte/writing/tasks.json
`{ "swt": [...], "essay": [...], "sst": [...] }`
- **swt** (Summarize Written Text): `{ id, title, text (220–300 words, academic), keyPoints: [3–4 main ideas — marker only],
  modelAnswer (ONE sentence, 30–60 words) }`. Candidate writes one sentence, 5–75 words, 10 min.
- **essay**: `{ id, title, prompt (2–3 sentences, argumentative/discuss, like PTE), keyPoints: [what a strong answer
  covers], modelAnswer (230–290 words, 4–5 paragraphs) }`. 200–300 words, 20 min.
- **sst** (Summarize Spoken Text): `{ id, title, script: [{speaker:"Lecturer", text}], cast, keyPoints: [3–4],
  modelAnswer (50–70 words) }`. Lecture 60–90 s (~170–230 words). Candidate writes 50–70 words, 10 min.

Audio (rendered later by scripts/render-pte-audio.mjs, Australian voices) adds `audio` to each script line, plus
`beep` handling for pte-smw.
