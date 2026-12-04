// Render every line of every listening test to listening/audio/<hash>.mp3 and tag
// each script line with its relative `audio` path in listening/tests.json.
// Goal: sound like a REAL IELTS recording — natural model, a distinct voice per
// speaker (woman vs man), different voice sets across tests for variety, natural
// delivery. Idempotent (skips clips already rendered).
//
//   set -a; . ~/Developer/oasc-voice/.env; set +a
//   node scripts/render-listening-audio.mjs --dry     # chars + credit cost, NO spend
//   node scripts/render-listening-audio.mjs           # render missing + tag tests.json
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "fs";
import { createHash } from "crypto";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const TESTS = join(ROOT, "listening", "tests.json");
const AUDIO_DIR = join(ROOT, "listening", "audio");
const MODEL = "eleven_multilingual_v2"; // natural, expressive — realistic speech (flash is cheaper but flatter)
const CREDITS_PER_CHAR = 1;             // multilingual_v2 ≈ 1 credit/char
const SETTINGS = { stability: 0.45, similarity_boost: 0.85, style: 0.15, use_speaker_boost: true };
const DRY = process.argv.includes("--dry");
const KEY = process.env.ELEVENLABS_API_KEY;
if (!existsSync(AUDIO_DIR)) mkdirSync(AUDIO_DIR, { recursive: true });

const sha = (voiceId, text) => createHash("sha256").update(`${voiceId}|${MODEL}|${text}`).digest("hex").slice(0, 32);

// Known-good public premade voices (fallback), varied native accents like real IELTS.
const FALLBACK = {
  female: ["Xb7hH8MSUJpSbSDYk0k2", "EXAVITQu4vr4xnSDxMaL", "pFZP5JQG7iQjIQuC4Bku", "XrExE9yKIg1WjnnlVkGX"], // Alice(GB), Sarah, Lily(GB), Matilda
  male: ["pNInz6obpgDQGcFmaJgB", "nPczCjzI2devNBz1zQrb", "JBFqnCBsd6RMkjVDRZzb", "TxGEqnHWrfWFTfGW9XjX"],   // Adam, Brian, George(GB), Josh
};

async function pools() {
  if (!KEY) return FALLBACK;
  try {
    const res = await fetch("https://api.elevenlabs.io/v1/voices", { headers: { "xi-api-key": KEY } });
    if (!res.ok) return FALLBACK;
    const { voices = [] } = await res.json();
    const en = voices.filter((v) => (v.labels?.language || "en").toLowerCase().startsWith("en"));
    const g = (x) => en.filter((v) => (v.labels?.gender || "").toLowerCase() === x).map((v) => v.voice_id);
    const female = g("female"), male = g("male");
    return { female: female.length ? female : FALLBACK.female, male: male.length ? male : FALLBACK.male };
  } catch { return FALLBACK; }
}

// Assign each speaker a stable voice. Women→female pool, men→male pool, others
// alternate; `offset` (per test) rotates the pool so different tests use different
// voices — like different exam recordings.
function voiceMap(speakers, pool, offset) {
  const map = {}; let f = offset, m = offset, o = offset;
  for (const sp of [...new Set(speakers)]) {
    if (/wom|female|girl|\bshe\b|^f$|ms |mrs |lady|female|woman[ab]?/i.test(sp)) map[sp] = pool.female[(f++) % pool.female.length];
    else if (/\bman\b|male|boy|\bhe\b|^m$|mr |guy|sir|man[ab]?/i.test(sp)) map[sp] = pool.male[(m++) % pool.male.length];
    else { // tutor/student/narrator/speaker — alternate genders for a mixed, natural cast
      const useF = (o % 2) === 0;
      map[sp] = useF ? pool.female[(f++) % pool.female.length] : pool.male[(m++) % pool.male.length];
      o++;
    }
  }
  return map;
}

async function renderOne(voiceId, text, out) {
  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}?output_format=mp3_44100_128`, {
    method: "POST",
    headers: { "xi-api-key": KEY, "Content-Type": "application/json" },
    body: JSON.stringify({ text, model_id: MODEL, voice_settings: SETTINGS }),
  });
  if (!res.ok) throw new Error(`ElevenLabs ${res.status}: ${(await res.text()).slice(0, 200)}`);
  writeFileSync(out, Buffer.from(await res.arrayBuffer()));
}

const tests = JSON.parse(readFileSync(TESTS, "utf8"));
const LIMARG = (process.argv.find((a) => a.startsWith("--limit=")) || "").split("=")[1];
const LIMIT = LIMARG ? parseInt(LIMARG, 10) : tests.length;
const pool = await pools();
let chars = 0, todo = 0, skipped = 0, rendered = 0;

for (let ti = 0; ti < tests.length; ti++) {
  if (ti >= LIMIT) continue; // only render the first LIMIT tests; the rest fall back to browser voices
  const t = tests[ti];
  for (const s of t.sections || []) {
    const vmap = voiceMap((s.script || []).map((l) => l.speaker || "Narrator"), pool, ti); // offset = test index → varied cast
    for (const line of s.script || []) {
      const text = String(line.text || "").trim();
      if (!text) continue;
      const voiceId = vmap[line.speaker || "Narrator"] || pool.female[0];
      const id = sha(voiceId, text);
      line.audio = `listening/audio/${id}.mp3`;
      chars += text.length;
      const out = join(AUDIO_DIR, `${id}.mp3`);
      if (existsSync(out)) { skipped++; continue; }
      todo++;
      if (DRY) continue;
      if (!KEY) { console.error("ELEVENLABS_API_KEY not set. Use --dry, or: set -a; . ~/Developer/oasc-voice/.env; set +a"); process.exit(1); }
      try { await renderOne(voiceId, text, out); rendered++; if (rendered % 25 === 0) process.stdout.write(`  ${rendered} rendered\n`); }
      catch (e) { console.error(`\n  x ${t.id}/${s.id}: ${e.message}`); process.exit(1); }
    }
  }
}

if (!DRY) writeFileSync(TESTS, JSON.stringify(tests, null, 2) + "\n");
const credits = Math.round(chars * CREDITS_PER_CHAR);
console.log(`\nModel: ${MODEL}. Tests: ${tests.length}. Characters: ${chars}. ~${credits} ElevenLabs credits.`);
console.log(DRY ? `DRY: would render ${todo} new clips, ${skipped} already present. (No spend.)` : `Rendered ${rendered}, skipped ${skipped}. tests.json tagged.`);
