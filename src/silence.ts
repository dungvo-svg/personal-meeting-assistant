// A meeting that has really started and then went quiet is over (owner 01/12/2026: "nghe đến khi nhận lệnh kết thúc hoặc họp im
// lặng", then "họp im lặng -> chỉ khi cuộc họp thật sự bắt đầu"). The main follower counts room speech; once the meeting has
// started, a long stretch without any is reported once so the session ends the meeting as if the owner had typed "kết thúc".
// The wait before a meeting (people joining, test sounds, the recorder's silence ghosts) never counts.
import { isHallucination } from './text.js';

/** Room speech lines before the meeting counts as started (01/12: the roll call was 5 lines, the agenda began at the 11th). */
export const STARTED_AFTER_LINES = 20;
/** Minutes without room speech, once started, before the meeting is taken as over. */
export const DEFAULT_SILENCE_MINUTES = 10;

export type Silence = { lines: number; started: boolean; lastSpeechAt: number; lastSpeechId?: number; reported: boolean };

export function newSilence(now: number, alreadyStarted = false): Silence {
  return { lines: 0, started: alreadyStarted, lastSpeechAt: now, reported: false };
}

/** Speech in the room: the speaker channel, or the owner's microphone while it is on in the meeting; at least three words. */
export function isRoomSpeech(item: any): boolean {
  if (!item || item.origin === 'system_gap' || isHallucination(item)) return false;
  const flags: string = item.boundary ?? '';
  if (flags.includes('CHANNEL_MIC') && (!flags.includes('MIC_STATE_ON') || flags.includes('MIC_BLEED'))) return false;
  return String(item.text ?? '').trim().split(/\s+/).filter(Boolean).length >= 3;
}

/** Counts the speech in a batch of items, as they arrive. */
export function noteItems(state: Silence, items: any[], now: number): Silence {
  for (const item of items) {
    if (!isRoomSpeech(item)) continue;
    state.lines++; state.lastSpeechAt = now; state.lastSpeechId = item.id; state.reported = false;
    if (state.lines >= STARTED_AFTER_LINES) state.started = true;
  }
  return state;
}

/** True once, when a started meeting has been quiet for `minutes` (0 or less: never). */
export function silenceDue(state: Silence, now: number, minutes: number): boolean {
  if (!(minutes > 0) || !state.started || state.reported) return false;
  if (now - state.lastSpeechAt < minutes * 60000) return false;
  state.reported = true;
  return true;
}
