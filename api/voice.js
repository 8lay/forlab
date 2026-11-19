/* A natural voice for the lecture reader: text is spoken by an Azure neural voice (Azure AI Speech).

   Settings (Azure App Service → Configuration):
     SPEECH_KEY     the key of an Azure AI Speech resource
     SPEECH_REGION  its region, for example "westeurope"
     SPEECH_VOICE   optional, default "en-US-AriaNeural" (a voice with speaking styles: friendly questions,
                    cheerful praise, gentle corrections). en-US-JennyNeural also has styles; any other voice reads in
                    its default tone.
   Without SPEECH_KEY the route answers 501 and the pages fall back to the browser's own voice.

   Only signed-in users can use it; each request is limited in size, each address and each account in rate,
   and finished audio is cached, so the same paragraph is paid for once. */
import crypto from "node:crypto";
import { limiter } from "./security.js";

const MAX_CHARS = 700;
const DAILY_CHARS = 120000; /* per account: about eight full lectures a day */
export const DEFAULT_VOICE = "en-US-AriaNeural";
/* How each kind of text is said. Only the pace changes a little (a neural voice shifted in pitch sounds artificial);
   the tone comes from the voice's own speaking styles, where the voice has them. */
const STYLES = {
  title: { rate: -6, after: 650 },
  heading: { rate: -4, after: 500 },
  body: { rate: 0, after: 280 },
  question: { rate: -3, after: 450 },
  options: { rate: -5, after: 700 },
  aside: { rate: 0, after: 300 },
  feedback: { rate: -2, after: 350 }
};
/* Azure voices with speaking styles, and the style for each kind of text. Feedback is cheerful after a right answer
   and gentle after a wrong one. Other voices read every kind in their natural default tone. */
const TONES = {
  "en-US-AriaNeural": { title: "narration-professional", heading: "narration-professional", body: "chat", question: "friendly", options: "friendly", aside: "chat", right: "cheerful", wrong: "empathetic" },
  "en-US-JennyNeural": { title: "assistant", heading: "assistant", body: "chat", question: "friendly", options: "friendly", aside: "chat", right: "cheerful", wrong: "friendly" }
};
const RIGHT = /^(correct|well done|full marks|right|yes)\b/i, WRONG = /^(not quite|wrong|no\b|incorrect)/i;

export function escapeXml(text) {
  return String(text).replace(/[<>&"']/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "\"": "&quot;", "'": "&apos;" })[c]);
}

/* text: plain text in which " … " marks a short pause (a gap in a sentence), and ⟦ipa:…⟧ a phonetic spelling, said
   as that sound (the pages turn "/ˈbaɪnəri/" into it). */
export function buildSsml(text, kind, speed, voice) {
  const style = STYLES[kind] || STYLES.body;
  const rate = Math.round((speed - 1) * 100 + style.rate);
  const tones = TONES[voice];
  const tone = tones && (kind === "feedback" ? (RIGHT.test(text.trim()) ? tones.right : WRONG.test(text.trim()) ? tones.wrong : tones.body) : tones[kind]);
  let body = escapeXml(text).split(/\s*…\s*/).join(" <break time=\"380ms\"/> ");
  body = body.replace(/⟦ipa:([^⟧]{1,40})⟧/g, (m, ph) => (/^[\p{L}\p{M}ˈˌːˑ.\s-]+$/u.test(ph) ? `<phoneme alphabet="ipa" ph="${ph.trim()}">sound</phoneme>` : ""));
  const said = `<prosody rate="${rate >= 0 ? "+" : ""}${rate}%">${body}</prosody>`;
  return "<speak version=\"1.0\" xmlns=\"http://www.w3.org/2001/10/synthesis\" xmlns:mstts=\"https://www.w3.org/2001/mstts\" xml:lang=\"en-US\">" +
    `<voice name="${escapeXml(voice)}">${tone ? `<mstts:express-as style="${tone}">${said}</mstts:express-as>` : said}` +
    `<break time="${style.after}ms"/></voice></speak>`;
}

async function azureSynthesize(ssml) {
  const region = process.env.SPEECH_REGION;
  const response = await fetch(`https://${encodeURIComponent(region)}.tts.speech.microsoft.com/cognitiveservices/v1`, {
    method: "POST",
    headers: {
      "Ocp-Apim-Subscription-Key": process.env.SPEECH_KEY,
      "Content-Type": "application/ssml+xml",
      "X-Microsoft-OutputFormat": "audio-24khz-48kbitrate-mono-mp3",
      "User-Agent": "forlab-api"
    },
    body: ssml
  });
  if (!response.ok) throw new Error(`Speech service answered ${response.status}`);
  return { audio: Buffer.from(await response.arrayBuffer()), type: "audio/mpeg" };
}

export function registerVoiceRoutes(app, {
  userFromRequest,
  configured = () => !!(process.env.SPEECH_KEY && process.env.SPEECH_REGION),
  voice = () => process.env.SPEECH_VOICE || DEFAULT_VOICE,
  synthesize = azureSynthesize,
  limits = {}
}) {
  const perAddress = limiter({ windowMs: 60 * 1000, limit: limits.perMinute ?? 90, message: "The voice is busy. Please wait a moment." });
  const cache = new Map(); /* key -> { audio, type }; the oldest entries are dropped first */
  const CACHE_ITEMS = 500;
  const usage = new Map(); /* user id -> { day, chars } */

  app.post("/api/voice", perAddress, async (req, res) => {
    try {
      if (!configured()) return res.status(501).json({ error: "The natural voice is not set up.", unavailable: true });
      const user = await userFromRequest(req);
      if (!user) return res.status(401).json({ error: "Please sign in to use the voice reader." });
      const { text, kind = "body", speed = 1 } = req.body ?? {};
      if (typeof text !== "string" || !text.trim() || text.length > MAX_CHARS) return res.status(400).json({ error: `Send between 1 and ${MAX_CHARS} characters.` });
      if (!Object.prototype.hasOwnProperty.call(STYLES, kind)) return res.status(400).json({ error: "Unknown kind of text." });
      const rate = Number(speed);
      if (!(rate >= 0.5 && rate <= 2)) return res.status(400).json({ error: "Speed must be between 0.5 and 2." });

      const ssml = buildSsml(text.trim(), kind, rate, voice());
      const key = crypto.createHash("sha256").update(ssml).digest("base64url");
      let out = cache.get(key);
      if (out) {
        cache.delete(key);
        cache.set(key, out);
      } else {
        const id = String(user._id), day = new Date().toISOString().slice(0, 10);
        const used = usage.get(id);
        const chars = (used && used.day === day ? used.chars : 0) + text.length;
        if (chars > DAILY_CHARS) return res.status(429).json({ error: "You have used today's natural voice. The device voice is used until tomorrow.", quota: true });
        usage.set(id, { day, chars });
        out = await synthesize(ssml);
        cache.set(key, out);
        if (cache.size > CACHE_ITEMS) cache.delete(cache.keys().next().value);
      }
      return res.json({ type: out.type, audio: out.audio.toString("base64") });
    } catch (error) {
      console.error("Voice request failed", error);
      return res.status(502).json({ error: "The voice service did not answer." });
    }
  });
}
