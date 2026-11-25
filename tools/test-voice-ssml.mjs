// How the natural voice is asked to say phonetic sounds (api/voice.js buildSsml).
// A sound on its own ("/s/ after p, t, k, f") must never be glued to the next word: it gets a pause before and after,
// and a single s or z is held. A voice that cannot say phonetic spellings names the sound instead.
import assert from "node:assert/strict";
import { buildSsml } from "../api/voice.js";

const inner = (text, voice) => buildSsml(text, "body", 1, voice).replace(/^.*<prosody[^>]*>|<\/prosody>.*$/g, "");
const NEURAL = "en-US-AndrewMultilingualNeural", HD = "en-US-Ava:DragonHDLatestNeural";

let n = 0;
function check(name, fn) { fn(); n++; }

check("a sound on its own has a pause after it", () => {
  const s = inner("⟦ipa:s⟧ after p, t, k, f: tests", NEURAL);
  assert.match(s, /<phoneme alphabet="ipa" ph="sː">sound<\/phoneme><break time="350ms"\/>\s+after p/);
  assert.match(s, /^\s*<break time="150ms"\/><phoneme/);
});
check("/ɪz/ is said as it is, with the pauses", () => {
  assert.match(inner("⟦ipa:ɪz⟧ after s, z", NEURAL), /ph="ɪz">sound<\/phoneme><break time="350ms"\/>/);
});
check("a whole word keeps its place in the sentence, with no pauses", () => {
  assert.equal(inner("binary ⟦ipa:ˈbaɪnəri⟧ is a word", NEURAL), "binary <phoneme alphabet=\"ipa\" ph=\"ˈbaɪnəri\">sound</phoneme> is a word");
});
check("the HD voice names a sound on its own", () => {
  assert.match(inner("⟦ipa:s⟧ after p, t, k, f", HD), /^\s*the s sound,\s+after p/);
  assert.match(inner("⟦ipa:ɪz⟧ after s", HD), /the iz sound,/);
});
check("the HD voice leaves out a whole word's spelling", () => {
  assert.equal(inner("binary ⟦ipa:ˈbaɪnəri⟧ is a word", HD), "binary is a word");
});

console.log(`test-voice-ssml.mjs: all ${n} phonetic-sound checks passed.`);
