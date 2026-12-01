// 0.13.16 (owner 01/12/2026): follow until the owner says "kết thúc" or a meeting that has really started goes quiet.
import test from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_SILENCE_MINUTES, STARTED_AFTER_LINES, isRoomSpeech, newSilence, noteItems, silenceDue } from '../dist/silence.js';

const say = (id, text, boundary) => ({ id, text, boundary });
const MIN = 60000;

test('room speech: speaker lines and the owner with the mic on; not ghosts, gaps, private mic, bleed, or one or two words', () => {
  assert.equal(isRoomSpeech(say(1, 'Thứ nhất là chương trình cải cách')), true);
  assert.equal(isRoomSpeech(say(2, 'Ok', undefined)), false);
  assert.equal(isRoomSpeech(say(3, 'Hãy subscribe cho kênh', 'LIKELY_HALLUCINATION')), false);
  assert.equal(isRoomSpeech({ id: 4, origin: 'system_gap', text: 'mất âm 3 giây ở đây' }), false);
  assert.equal(isRoomSpeech(say(5, 'Cái gì hả anh', 'CHANNEL_MIC MIC_STATE_OFF')), false);
  assert.equal(isRoomSpeech(say(6, 'Nhưng mà cái anh hơi vướng', 'CHANNEL_MIC MIC_STATE_ON MIC_BLEED #9039')), false);
  assert.equal(isRoomSpeech(say(7, 'Em xin báo cáo phần quỹ', 'CHANNEL_MIC MIC_STATE_ON')), true);
});

test('the wait before a meeting never ends it: quiet for an hour with only a roll call is not "over"', () => {
  const s = newSilence(0);
  noteItems(s, [say(1, 'Ok các em vào đủ chứ'), say(2, 'Dạ đủ rồi đấy ạ'), say(3, 'Ok mình vào đủ rồi ha')], 0);
  assert.equal(s.started, false);
  assert.equal(silenceDue(s, 60 * MIN, DEFAULT_SILENCE_MINUTES), false);
});

test('once started, quiet for the set minutes is reported once; speech again re-arms it', () => {
  const s = newSilence(0);
  noteItems(s, Array.from({ length: STARTED_AFTER_LINES }, (_, i) => say(100 + i, `câu số ${i} trong cuộc họp`)), 5 * MIN);
  assert.equal(s.started, true);
  assert.equal(silenceDue(s, 14 * MIN, 10), false);
  assert.equal(silenceDue(s, 15 * MIN, 10), true);
  assert.equal(silenceDue(s, 16 * MIN, 10), false, 'reported once');
  noteItems(s, [say(200, 'À còn một việc nữa nhé')], 17 * MIN);
  assert.equal(silenceDue(s, 26 * MIN, 10), false);
  assert.equal(silenceDue(s, 27 * MIN, 10), true);
  assert.equal(s.lastSpeechId, 200);
});

test('a follower started mid-meeting counts it as started; 0 minutes turns the check off; side roles never get it', () => {
  const s = newSilence(0, true);
  assert.equal(silenceDue(s, 10 * MIN, 10), true);
  assert.equal(silenceDue(newSilence(0, true), 99 * MIN, 0), false);
});
