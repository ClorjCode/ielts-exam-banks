// Render every line of the OET listening tests to oet/listening/audio/<hash>.mp3 and
// tag each script line with its relative `audio` path in oet/listening/tests.json.
// Each section's `cast` gives every speaker's gender; the Narrator is always Alice
// (British). Voices rotate per test so the two recordings sound different.
//   set -a; . ~/Developer/oasc-voice/.env; set +a
//   node scripts/render-oet-listening-audio.mjs --dry
//   node scripts/render-oet-listening-audio.mjs
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "fs";
import { createHash } from "crypto";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const TESTS = join(ROOT, "oet", "listening", "tests.json");
const AUDIO_DIR = join(ROOT, "oet", "listening", "audio");
const MODEL = "eleven_multilingual_v2";
const SETTINGS = { stability: 0.45, similarity_boost: 0.85, style: 0.15, use_speaker_boost: true };
const DRY = process.argv.includes("--dry");
const KEY = process.env.ELEVENLABS_API_KEY;
if (!existsSync(AUDIO_DIR)) mkdirSync(AUDIO_DIR, { recursive: true });
const NARRATOR = "Xb7hH8MSUJpSbSDYk0k2"; // Alice (GB)
const FEMALE = ["pFZP5JQG7iQjIQuC4Bku", "XrExE9yKIg1WjnnlVkGX", "EXAVITQu4vr4xnSDxMaL"]; // Lily (GB), Matilda, Sarah
const MALE = ["JBFqnCBsd6RMkjVDRZzb", "nPczCjzI2devNBz1zQrb", "pNInz6obpgDQGcFmaJgB", "TxGEqnHWrfWFTfGW9XjX"]; // George (GB), Brian, Adam, Josh
const sha = (v, text) => createHash("sha256").update(`${v}|${MODEL}|${text}`).digest("hex").slice(0, 32);

async function renderOne(voiceId, text, out) {
  for (let attempt = 0; attempt < 3; attempt++) {
    const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}?output_format=mp3_44100_128`, {
      method: "POST", headers: { "xi-api-key": KEY, "Content-Type": "application/json" },
      body: JSON.stringify({ text, model_id: MODEL, voice_settings: SETTINGS }),
    });
    if (res.ok) { writeFileSync(out, Buffer.from(await res.arrayBuffer())); return; }
    const body = (await res.text()).slice(0, 200);
    if (res.status === 429 || res.status >= 500) { await new Promise((r) => setTimeout(r, 3000 * (attempt + 1))); continue; }
    throw new Error(`ElevenLabs ${res.status}: ${body}`);
  }
  throw new Error("ElevenLabs: retries exhausted");
}

const tests = JSON.parse(readFileSync(TESTS, "utf8"));
let chars = 0, todo = 0, done = 0;
for (let ti = 0; ti < tests.length; ti++) {
  for (const s of tests[ti].sections || []) {
    const cast = s.cast || {};
    const map = {}; let f = ti, m = ti;
    for (const sp of [...new Set((s.script || []).map((l) => l.speaker))]) {
      if (sp === "Narrator") map[sp] = NARRATOR;
      else if ((cast[sp] || "female") === "male") map[sp] = MALE[(m++) % MALE.length];
      else map[sp] = FEMALE[(f++) % FEMALE.length];
    }
    for (const line of s.script || []) {
      const text = String(line.text || "").trim(); if (!text) continue;
      const v = map[line.speaker] || NARRATOR; const id = sha(v, text);
      line.audio = `oet/listening/audio/${id}.mp3`; chars += text.length;
      const out = join(AUDIO_DIR, `${id}.mp3`);
      if (existsSync(out)) continue;
      todo++; if (DRY) continue;
      if (!KEY) { console.error("ELEVENLABS_API_KEY not set"); process.exit(1); }
      try { await renderOne(v, text, out); done++; if (done % 25 === 0) console.log(`  ${done} rendered`); }
      catch (e) { writeFileSync(TESTS, JSON.stringify(tests, null, 2) + "\n"); console.error(`x ${tests[ti].id}/${s.id}: ${e.message}`); process.exit(1); }
    }
  }
}
if (!DRY) writeFileSync(TESTS, JSON.stringify(tests, null, 2) + "\n");
console.log(`chars ${chars}; ${DRY ? `would render ${todo}` : `rendered ${done}`}`);
