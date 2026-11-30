// 0.13.13: Lao names said by Vietnamese speakers, matched by sound and marked "(≈ Name?)". Names and sentences here are made up.
import test from 'node:test';
import assert from 'node:assert/strict';
import { markSounds, soundKey, soundMatches } from '../dist/sounds.js';

const G = [{ name: 'Phonsavanh', sounds: ['phon xa van'] }, { name: 'Sikhottabong', sounds: ['si khot ta bong'] }];

test('sound key: tones and spellings of one sound are one key', () => {
  assert.equal(soundKey('Phôn'), soundKey('phon'));
  assert.equal(soundKey('xả'), soundKey('sa'));
  assert.equal(soundKey('khốt'), soundKey('cót'));
});

test('a stretch that sounds like a name is marked after it; the words stay as heard', () => {
  assert.equal(markSounds('mai giao hàng cho bên phôn xa văn nhé', G), 'mai giao hàng cho bên phôn xa văn (≈ Phonsavanh?) nhé');
  assert.equal(markSounds('gói si khốt tà bông nộp thứ sáu', G), 'gói si khốt tà bông (≈ Sikhottabong?) nộp thứ sáu');
  assert.deepEqual(soundMatches('hồ sơ phông sa vằn đã in', G).map(h => [h.name, h.heard]), [['Phonsavanh', 'phông sa vằn']]);
});

test('no mark: other first sound, other last syllable, an everyday first word, a name already written by the variant list', () => {
  assert.equal(markSounds('bên kia xa văn phòng', G), 'bên kia xa văn phòng');
  assert.equal(markSounds('phôn xa vời', G), 'phôn xa vời');
  assert.equal(markSounds('này xa văn', G), 'này xa văn');
  assert.equal(markSounds('gửi Phonsavanh (nghe: phôn xa văn) hôm nay', G), 'gửi Phonsavanh (nghe: phôn xa văn) hôm nay');
  assert.equal(markSounds('không có tên nào', []), 'không có tên nào');
});
