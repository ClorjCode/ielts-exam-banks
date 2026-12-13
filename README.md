# ielts-exam-banks

Original IELTS practice content for SpeakEasy (speakeasyexam.com), served via jsDelivr pinned by commit SHA.

**Used by 📱 MOBILE (iOS app) and 🌐 WEB (speakeasyexam.com).** Free users get one free
mini-mock / sample per section; full tests are **PRO**. Pinned by `BANKS_SHA` in
`lib/exam/bankConfig.js` — **two copies** (app `SpeakEasyReady/lib/exam/bankConfig.js` and Base44
`src/lib/exam/bankConfig.js`); bump both. Full map of every SpeakEasy bank/sample/lesson:
[speakeasy-exam-banks/CONTENT-MAP.md](https://github.com/ClorjCode/speakeasy-exam-banks/blob/main/CONTENT-MAP.md).

- `reading/academic.json` — 📱🌐 Academic Reading tests (3 passages / 40 Qs each)
- `reading/general.json` — 📱🌐 General Training Reading tests (3 sections / 40 Qs each)
- `listening/tests.json` — 📱🌐 Listening tests (4 sections / 40 Qs each) with spoken scripts
- `listening/audio/` — 📱🌐 pre-rendered ElevenLabs clips keyed by content hash (incl. voiced listening-lesson minis)
- `oet/reading/tests.json` — 📱🌐 OET Reading tests (Parts A, B, C / 42 Qs each)
- `oet/listening/tests.json` + `oet/listening/audio/` — 📱🌐 OET Listening tests (Parts A, B, C / 42 Qs each), ElevenLabs clips (`scripts/render-oet-listening-audio.mjs`)

All content original. Schema: see SpeakEasy src/lib/exam/scoring.js.
