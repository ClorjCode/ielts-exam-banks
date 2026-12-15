// Render PTE Listening (+ Summarize Spoken Text) audio with ElevenLabs, Australian accent
// where a voice is available. Tags each script line with a relative `audio` path.
// pte-smw: the final `missing` words are NOT spoken; the line is rendered without them and
// item.beep points at a shared beep clip, played straight after.
//   set -a; . ~/Developer/oasc-voice/.env; set +a
//   PTE_FEMALE=id1,id2 PTE_MALE=id1,id2 node scripts/render-pte-audio.mjs [--dry]
// Voice ids are in the hash, so changing a voice re-renders only that voice's lines.
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "fs";
import { createHash } from "crypto";
import { execFileSync } from "child_process";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const AUDIO_REL = "pte/audio";
const AUDIO_DIR = join(ROOT, AUDIO_REL);
const MODEL = "eleven_multilingual_v2";
const SETTINGS = { stability: 0.5, similarity_boost: 0.85, style: 0.1, use_speaker_boost: true };
const DRY = process.argv.includes("--dry");
const KEY = process.env.ELEVENLABS_API_KEY;
// Charlie = premade Australian male. Female: no Australian voice on this key yet → British
// Female = Emily + Anne (Australian, Voice Library ids, usable by id via the API).
const MALE = (process.env.PTE_MALE || "IKne3meq5aSn9XLyUdCD").split(",").filter(Boolean);
const FEMALE = (process.env.PTE_FEMALE || "zMK1eWY5DTw3Jjb8efU8,ZkDZ5VCyH0GGbxO7o4aO").split(",").filter(Boolean);
if (!existsSync(AUDIO_DIR)) mkdirSync(AUDIO_DIR, { recursive: true });
const sha = (v, text) => createHash("sha256").update(`${v}|${MODEL}|${text}`).digest("hex").slice(0, 32);

const BEEP = join(AUDIO_DIR, "beep.mp3");
if (!existsSync(BEEP)) execFileSync("ffmpeg", ["-loglevel", "error", "-f", "lavfi", "-i", "sine=frequency=1000:duration=0.6", "-af", "afade=t=in:d=0.02,afade=t=out:st=0.55:d=0.05,volume=0.5", "-ar", "44100", "-b:a", "128k", BEEP]);

async function renderOne(voiceId, text, out) {
  for (let attempt = 0; attempt < 4; attempt++) {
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

let chars = 0, todo = 0, done = 0;
async function voiceItem(item, seed) {
  const cast = item.cast || {};
  const map = {}; let f = seed, m = seed;
  for (const sp of [...new Set((item.script || []).map((l) => l.speaker))]) {
    map[sp] = (cast[sp] || "female") === "male" ? MALE[(m++) % MALE.length] : FEMALE[(f++) % FEMALE.length];
  }
  const lines = item.script || [];
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    let text = String(line.text || "").trim(); if (!text) continue;
    if (item.type === "pte-smw" && i === lines.length - 1 && item.missing) {
      const miss = String(item.missing).trim();
      const at = text.toLowerCase().lastIndexOf(miss.toLowerCase());
      if (at < 0) throw new Error(`${item.id}: missing words not at end of script`);
      text = text.slice(0, at).trim();
      item.beep = `${AUDIO_REL}/beep.mp3`;
    }
    const v = map[line.speaker] || FEMALE[0]; const id = sha(v, text);
    line.audio = `${AUDIO_REL}/${id}.mp3`; chars += text.length;
    const out = join(AUDIO_DIR, `${id}.mp3`);
    if (existsSync(out)) continue;
    todo++; if (DRY) continue;
    if (!KEY) { console.error("ELEVENLABS_API_KEY not set"); process.exit(1); }
    await renderOne(v, text, out); done++; if (done % 20 === 0) console.log(`  ${done} rendered`);
  }
}

const LT = join(ROOT, "pte/listening/tests.json");
const WT = join(ROOT, "pte/writing/tasks.json");
const tests = JSON.parse(readFileSync(LT, "utf8"));
const writing = JSON.parse(readFileSync(WT, "utf8"));
const save = () => { if (!DRY) { writeFileSync(LT, JSON.stringify(tests, null, 2) + "\n"); writeFileSync(WT, JSON.stringify(writing, null, 2) + "\n"); } };
try {
  let seed = 0;
  for (const t of tests) for (const it of t.items || []) await voiceItem(it, seed++);
  for (const it of writing.sst || []) await voiceItem({ ...it, type: "pte-sst" }, seed++).then(() => {});
} catch (e) { save(); console.error("x", e.message); process.exit(1); }
save();
console.log(`chars ${chars}; ${DRY ? `would render ${todo}` : `rendered ${done}`}; male=${MALE} female=${FEMALE}`);
