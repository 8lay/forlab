/* A natural voice for the lecture reader: text is spoken by an Azure neural voice (Azure AI Speech).

   Settings (Azure App Service → Configuration). Common other names work too, so a key saved under another name is
   still found:
     SPEECH_KEY     the key of an Azure AI Speech resource (also AZURE_SPEECH_KEY, SPEECH_API_KEY, AZURE_TTS_KEY,
                    VOICE_KEY, TTS_KEY)
     SPEECH_REGION  its region, e.g. "westeurope" (also AZURE_SPEECH_REGION, SPEECH_API_REGION, AZURE_TTS_REGION,
                    VOICE_REGION, TTS_REGION). Written any way: "West Europe", "westeurope", or the resource's
                    endpoint address all work.
   Readers choose a male voice (the default) or a female one:
     male    Andrew (en-US-AndrewMultilingualNeural), a warm, conversational voice; else en-US-AndrewNeural, else
             Guy (en-US-GuyNeural)
     female  Ava (en-US-AvaMultilingualNeural), a natural, conversational voice that every neural region serves and
             that supports pace, pauses and phonetic spellings; else Aria (en-US-AriaNeural), with speaking styles
     SPEECH_VOICE_MALE  optional: the one male voice to use instead
     SPEECH_VOICE       optional: the one female voice to use instead. For Azure's HD voice set
                        SPEECH_VOICE=en-US-Ava:DragonHDLatestNeural and use "Test the voice" on the admin page: HD
                        voices are served in fewer regions and do not take phonetic spellings.
   Without a key the route answers 501 and the pages fall back to the browser's own voice. The admin page can test
   the voice and shows Azure's exact answer (GET/POST /api/admin/voice).

   Only signed-in users can use it; each request is limited in size, each address and each account in rate,
   and finished audio is cached, so the same paragraph is paid for once. */
import crypto from "node:crypto";
import { limiter } from "./security.js";

const MAX_CHARS = 700;
const DAILY_CHARS = 120000; /* per account: about eight full lectures a day */
/* All readers together, per day (UTC): only new text counts, since text already read is answered from the cache.
   Without it, many new accounts could each use their own allowance and run up the Azure bill. VOICE_DAILY_LIMIT
   (an app setting, in characters) changes it. */
const SITE_DAILY_CHARS = 2000000;
/* the voices tried in order for each choice (unless a setting names one); the first one the region serves is kept */
export const VOICE_SETS = {
  male: ["en-US-AndrewMultilingualNeural", "en-US-AndrewNeural", "en-US-GuyNeural"],
  female: ["en-US-AvaMultilingualNeural", "en-US-AriaNeural"]
};
export const DEFAULT_GENDER = "male";
export const VOICES = VOICE_SETS[DEFAULT_GENDER];
export const DEFAULT_VOICE = VOICES[0];
export const genderOf = (g) => (g === "female" ? "female" : "male");
const KEY_NAMES = ["SPEECH_KEY", "AZURE_SPEECH_KEY", "SPEECH_API_KEY", "AZURE_TTS_KEY", "VOICE_KEY", "TTS_KEY", "AZURE_SPEECH_SERVICE_KEY", "SPEECH_SERVICE_KEY"];
const REGION_NAMES = ["SPEECH_REGION", "AZURE_SPEECH_REGION", "SPEECH_API_REGION", "AZURE_TTS_REGION", "VOICE_REGION", "TTS_REGION", "AZURE_SPEECH_SERVICE_REGION", "SPEECH_SERVICE_REGION"];

/* the key and region from the settings, whatever they were called, tidied up */
export function speechSettings(env = process.env) {
  const keyName = KEY_NAMES.find((n) => env[n] && String(env[n]).trim());
  const regionName = REGION_NAMES.find((n) => env[n] && String(env[n]).trim());
  const key = keyName ? String(env[keyName]).trim() : "";
  let region = regionName ? String(env[regionName]).trim().toLowerCase() : "";
  /* an endpoint address pasted as the region: https://westeurope.api.cognitive.microsoft.com/ → westeurope */
  const host = region.match(/^(?:https?:\/\/)?([a-z0-9-]+)\.(?:api\.cognitive|tts\.speech|stt\.speech|cognitiveservices)/);
  if (host) region = host[1];
  region = region.replace(/[^a-z0-9]/g, ""); /* "West Europe" → westeurope */
  return { key, region, keyName: keyName || null, regionName: regionName || null, voice: (env.SPEECH_VOICE || "").trim() || null,
    voiceMale: (env.SPEECH_VOICE_MALE || "").trim() || null };
}

/* the voice a setting fixes for this choice, if any */
export function fixedVoice(cfg, gender) {
  return genderOf(gender) === "female" ? cfg.voice || null : cfg.voiceMale || null;
}

/* How each kind of text is said: natural normal speaking speed with minimal trailing dead air */
const STYLES = {
  title: { rate: -3, after: 180 },
  heading: { rate: -2, after: 140 },
  body: { rate: 0, after: 0 },
  question: { rate: -2, after: 140 },
  options: { rate: -2, after: 160 },
  aside: { rate: 0, after: 0 },
  feedback: { rate: 0, after: 120 }
};
/* Voices with named speaking styles, and the style for each kind of text (the HD voice needs none: it hears the tone
   in the text itself). Feedback is cheerful after a right answer and gentle after a wrong one. */
const TONES = {
  "en-US-AriaNeural": { title: "narration-professional", heading: "narration-professional", body: "chat", question: "friendly", options: "friendly", aside: "chat", right: "cheerful", wrong: "empathetic" },
  "en-US-JennyNeural": { title: "assistant", heading: "assistant", body: "chat", question: "friendly", options: "friendly", aside: "chat", right: "cheerful", wrong: "friendly" }
};
const RIGHT = /^(correct|well done|full marks|right|yes)\b/i, WRONG = /^(not quite|wrong|no\b|incorrect)/i;
const isHD = (voice) => /DragonHD/i.test(voice);
/* the name of a sound, for a voice that cannot say a phonetic spelling (the same list as the pages' device voice) */
export const SOUND_NAMES = { s: "s", z: "z", "ɪz": "iz", f: "f", v: "v", k: "k", t: "t", d: "d", p: "p", b: "b", "ʃ": "sh", "θ": "th", "ð": "th", ks: "ks", ef: "ef", "eɪ": "ay", "iː": "ee" };

export function escapeXml(text) {
  return String(text).replace(/[<>&"']/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "\"": "&quot;", "'": "&apos;" })[c]);
}

/* text: plain text in which " … " marks a short pause (a gap in a sentence), and ⟦ipa:…⟧ a phonetic spelling, said
   as that sound (the pages turn "/ˈbaɪnəri/" into it). */
export function buildSsml(text, kind, speed, voice) {
  const style = STYLES[kind] || STYLES.body;
  const rate = Math.max(-50, Math.min(100, Math.round((speed - 1) * 100 + style.rate)));
  const tones = TONES[voice];
  const tone = tones && (kind === "feedback" ? (RIGHT.test(text.trim()) ? tones.right : WRONG.test(text.trim()) ? tones.wrong : tones.body) : tones[kind]);
  let body = escapeXml(text).split(/\s*…\s*/).join(" <break time=\"140ms\"/> ");
  /* phonetic spellings: said as the sound where the voice supports it. A sound on its own (/s/, /z/, /ɪz/, as in "/s/
     after p, t, k, f") gets a short pause before it and a clear one after it, and a single s, z, f, v, sh or th sound
     is held a little ("sss… after"), so it is never glued to the next word ("safter"). The HD voice cannot say
     phonetic spellings: a sound on its own is named instead ("the s sound"), and a whole word is left out. */
  body = body.replace(/\s*⟦ipa:([^⟧]{1,40})⟧/g, (m, raw) => {
    const ph = raw.trim(), alone = ph.replace(/[ˈˌː]/g, "").length <= 3;
    if (!isHD(voice) && /^[\p{L}\p{M}ˈˌːˑ.\s-]+$/u.test(ph)) {
      if (!alone) return ` <phoneme alphabet="ipa" ph="${ph}">sound</phoneme>`;
      const held = /^[szfvʃʒθð]$/.test(ph) ? ph + "ː" : ph;
      return ` <break time="150ms"/><phoneme alphabet="ipa" ph="${held}">sound</phoneme><break time="350ms"/> `;
    }
    return alone && SOUND_NAMES[ph] ? ` the ${SOUND_NAMES[ph]} sound, ` : "";
  });
  /* a spelling left out leaves no empty brackets behind: "an HTML file (/eɪ/)" → "an HTML file" */
  body = body.replace(/\s*\(\s*[,;]?\s*\)/g, "").replace(/\(\s*[,;]\s*/g, "(");
  const said = `<prosody rate="${rate >= 0 ? "+" : ""}${rate}%">${body}</prosody>`;
  /* a multilingual voice is kept in English, so a word like "chmod" is not read with another accent */
  const inner = /Multilingual|DragonHD/i.test(voice) ? `<lang xml:lang="en-US">${said}</lang>` : said;
  const tail = style.after > 0 ? `<break time="${style.after}ms"/>` : "";
  return "<speak version=\"1.0\" xmlns=\"http://www.w3.org/2001/10/synthesis\" xmlns:mstts=\"https://www.w3.org/2001/mstts\" xml:lang=\"en-US\">" +
    `<voice name="${escapeXml(voice)}">${tone ? `<mstts:express-as style="${tone}">${inner}</mstts:express-as>` : inner}` +
    `${tail}</voice></speak>`;
}

/* one request to Azure; a failure carries Azure's status and message */
async function azureSynthesize(ssml, { key, region }) {
  const response = await fetch(`https://${region}.tts.speech.microsoft.com/cognitiveservices/v1`, {
    method: "POST",
    headers: {
      "Ocp-Apim-Subscription-Key": key,
      "Content-Type": "application/ssml+xml",
      "X-Microsoft-OutputFormat": "audio-24khz-96kbitrate-mono-mp3",
      "User-Agent": "forlab-api"
    },
    body: ssml
  });
  if (!response.ok) {
    const detail = (await response.text().catch(() => "")).slice(0, 300);
    const error = new Error(`Speech service answered ${response.status}${detail ? ": " + detail : ""}`);
    error.status = response.status;
    throw error;
  }
  return { audio: Buffer.from(await response.arrayBuffer()), type: "audio/mpeg" };
}

/* The voices to try, best first. A voice the region does not serve (or whose features it rejects) is skipped, and
   the first that works is kept for an hour. A wrong key or region stops at once: another voice would not help. */
export function makeSpeaker({ settings = () => speechSettings(), synthesize = azureSynthesize, now = () => Date.now() } = {}) {
  const chosen = { male: null, female: null }, chosenAt = { male: 0, female: 0 };
  async function speak(text, kind, speed, gender = DEFAULT_GENDER) {
    const g = genderOf(gender), cfg = settings(), fixed = fixedVoice(cfg, g), set = VOICE_SETS[g];
    const list = fixed ? [fixed] : chosen[g] && now() - chosenAt[g] < 60 * 60 * 1000 ? [chosen[g], ...set.filter((v) => v !== chosen[g])] : set;
    const tried = [];
    for (const voice of list) {
      try {
        const out = await synthesize(buildSsml(text, kind, speed, voice), cfg);
        if (!fixed && chosen[g] !== voice) { chosen[g] = voice; chosenAt[g] = now(); }
        return { ...out, voice, tried };
      } catch (error) {
        tried.push({ voice, status: error.status || 0, message: error.message });
        if (error.status === 401 || error.status === 403 || error.status === 429 || !error.status) { error.tried = tried; throw error; }
      }
    }
    const error = new Error("No voice could be used: " + tried.map((t) => `${t.voice} (${t.status})`).join(", "));
    error.status = 400; error.tried = tried;
    throw error;
  }
  return { speak, chosen: (gender = DEFAULT_GENDER) => chosen[genderOf(gender)] };
}

export function registerVoiceRoutes(app, {
  userFromRequest,
  settings = () => speechSettings(),
  configured = () => { const c = settings(); return !!(c.key && c.region); },
  synthesize = azureSynthesize,
  limits = {},
  siteDailyChars = Number(process.env.VOICE_DAILY_LIMIT) > 0 ? Number(process.env.VOICE_DAILY_LIMIT) : SITE_DAILY_CHARS
}) {
  const speaker = makeSpeaker({ settings, synthesize });
  const perAddress = limiter({ windowMs: 60 * 1000, limit: limits.perMinute ?? 90, message: "The voice is busy. Please wait a moment." });
  const cache = new Map(); /* key -> { audio, type }; the oldest entries are dropped first */
  const CACHE_ITEMS = 500;
  const usage = new Map(); /* user id -> { day, chars } */
  let site = { day: "", chars: 0, warned: false }; /* everyone's new text today */

  app.post("/api/voice", perAddress, async (req, res) => {
    try {
      if (!configured()) return res.status(501).json({ error: "The natural voice is not set up.", unavailable: true });
      const user = await userFromRequest(req);
      if (!user) return res.status(401).json({ error: "Please sign in to use the voice reader." });
      const { text, kind = "body", speed = 1, voice: who = DEFAULT_GENDER } = req.body ?? {};
      if (typeof text !== "string" || !text.trim() || text.length > MAX_CHARS) return res.status(400).json({ error: `Send between 1 and ${MAX_CHARS} characters.` });
      if (!Object.prototype.hasOwnProperty.call(STYLES, kind)) return res.status(400).json({ error: "Unknown kind of text." });
      const rate = Number(speed);
      if (!(rate >= 0.5 && rate <= 2)) return res.status(400).json({ error: "Speed must be between 0.5 and 2." });
      if (who !== "male" && who !== "female") return res.status(400).json({ error: "The voice must be male or female." });

      const key = crypto.createHash("sha256").update(JSON.stringify([text.trim(), kind, rate, who, fixedVoice(settings(), who) || ""])).digest("base64url");
      let out = cache.get(key);
      if (out) {
        cache.delete(key);
        cache.set(key, out);
      } else {
        const id = String(user._id), day = new Date().toISOString().slice(0, 10);
        const used = usage.get(id);
        const chars = (used && used.day === day ? used.chars : 0) + text.length;
        if (chars > DAILY_CHARS) return res.status(429).json({ error: "You have used today's natural voice. The device voice is used until tomorrow.", quota: true });
        if (site.day !== day) site = { day, chars: 0, warned: false };
        if (site.chars + text.length > siteDailyChars) {
          if (!site.warned) { site.warned = true; console.warn(`Voice: today's limit for the whole site (${siteDailyChars} characters) is used up; readers get the device voice until tomorrow.`); }
          return res.status(429).json({ error: "The natural voice has been used a lot today. The device voice is used until tomorrow.", quota: true });
        }
        usage.set(id, { day, chars });
        site.chars += text.length;
        out = await speaker.speak(text.trim(), kind, rate, who);
        cache.set(key, out);
        if (cache.size > CACHE_ITEMS) cache.delete(cache.keys().next().value);
      }
      return res.json({ type: out.type, audio: out.audio.toString("base64") });
    } catch (error) {
      console.error("Voice request failed", error.message, error.tried || "");
      return res.status(502).json({ error: "The voice service did not answer." });
    }
  });
  return { speaker };
}
