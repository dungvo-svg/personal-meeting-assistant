// Lao proper names said by Vietnamese speakers (0.13.13, owner 30/11): a hospital, a province or a person's Lao name is said the way a
// Vietnamese ear hears it, and the ASR writes everyday Vietnamese words for it ("nắp con luồng", "nam quân luộng", "nạc phấn luận" for
// Nakhonluang; "mao sốt", "mô hồ suốt" for Mahosot). The spellings never repeat, so a list of variants cannot catch them. Each glossary
// entry may carry `sounds`: how a Vietnamese speaker says the name ("na khon luong"). A stretch of 1–4 words that sounds like one is
// marked "(≈ Name?)" after it: a hint for Claude to read, never a rewrite of the words.
// Measured 30/11 on the RAW of 21 real meetings: the rules below (same first sound, the name's last syllable ending the stretch, 30%
// of the sound key at most, no everyday first word) kept the true hearings and dropped the "… luôn" / "… mà lên" / "này số lượng"
// stretches a looser match took for names.

const STRIP = (text: string) => text.normalize('NFD').replace(/\p{Mn}/gu, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
// One syllable as the ear hears it: tones gone, spellings of the same sound made one (c/k/q, d/gi/r, x/s, ch/tr, ph/f…).
export function soundKey(syllable: string): string {
  let w = STRIP(syllable);
  for (const [a, b] of [['ngh', 'ng'], ['gh', 'g'], ['gi', 'z'], ['qu', 'kw'], ['kh', 'k'], ['ph', 'f'], ['th', 't'], ['tr', 'c'], ['ch', 'c'], ['d', 'z'], ['r', 'z'], ['x', 's'], ['q', 'k'], ['c', 'k'], ['y', 'i'], ['w', 'u']] as const) w = w.split(a).join(b);
  return w.replace(/(.)\1+/g, '$1');
}
const words = (text: string) => [...text.matchAll(/[\p{L}\p{N}]+/gu)].map(m => ({ word: m[0], start: m.index!, end: m.index! + m[0].length }));
function distance(a: string, b: string) {
  let previous = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) row.push(Math.min(previous[j] + 1, row[j - 1] + 1, previous[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)));
    previous = row;
  }
  return previous[b.length];
}
const MAX_SHARE = Number(process.env.PMA_SOUND_SHARE ?? 0.3);
// A stretch that begins with an everyday word is speech, not a name ("này số lượng", "mà có một" sounded like names at 30%).
const EVERYDAY = new Set(['này', 'nào', 'nó', 'mà', 'là', 'có', 'cái', 'thì', 'và', 'của', 'cho', 'chỗ', 'với', 'đã', 'sẽ', 'các', 'những', 'nhưng', 'nên', 'không']); const MIN_KEY = 7;

export type SoundEntry = { name: string; sounds?: string[] };
// The stretches of `text` that sound like a glossary name, best first, never overlapping and never inside "(…)" (a name already
// written by the variant list, "Mahosot (nghe: mao sốt)", is not marked again).
export function soundMatches(text: string, glossary: SoundEntry[]): { start: number; end: number; name: string; heard: string }[] {
  const all = words(text); const found: { start: number; end: number; name: string; heard: string; share: number; from: number; to: number }[] = [];
  const inside = (at: number) => { const open = text.lastIndexOf('(', at); return open >= 0 && text.indexOf(')', open) >= at; };
  for (const entry of glossary) for (const sound of entry.sounds ?? []) {
    const parts = sound.split(/\s+/).filter(Boolean).map(soundKey); const key = parts.join('');
    if (key.length < MIN_KEY) continue;
    const last = parts.at(-1)!;
    for (let size = 1; size <= 4; size++) for (let i = 0; i + size <= all.length; i++) {
      const window = all.slice(i, i + size); const keys = window.map(w => soundKey(w.word)); const heard = keys.join('');
      if (EVERYDAY.has(window[0].word.toLowerCase())) continue;
      if (heard.length < 0.8 * key.length || heard.length > 1.25 * key.length || heard[0] !== key[0]) continue;
      if (distance(heard.slice(-last.length), last) > 1) continue;  // the name's last syllable ends the stretch
      const share = distance(heard, key) / Math.max(heard.length, key.length);
      if (share > MAX_SHARE || inside(window[0].start)) continue;
      found.push({ start: window[0].start, end: window.at(-1)!.end, name: entry.name, heard: text.slice(window[0].start, window.at(-1)!.end), share, from: i, to: i + size });
    }
  }
  const taken = new Set<number>(); const kept: typeof found = [];
  for (const hit of found.sort((a, b) => a.share - b.share)) {
    if (Array.from({ length: hit.to - hit.from }, (_, k) => hit.from + k).some(k => taken.has(k))) continue;
    for (let k = hit.from; k < hit.to; k++) taken.add(k); kept.push(hit);
  }
  return kept.sort((a, b) => a.start - b.start).map(({ start, end, name, heard }) => ({ start, end, name, heard }));
}
// The text with "(≈ Name?)" after each stretch that sounds like a name of the glossary.
export function markSounds(text: string, glossary: SoundEntry[]): string {
  const hits = soundMatches(text, glossary); if (!hits.length) return text;
  let out = ''; let at = 0;
  for (const hit of hits) { out += text.slice(at, hit.end) + ` (≈ ${hit.name}?)`; at = hit.end; }
  return out + text.slice(at);
}
