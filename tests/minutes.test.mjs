// 0.13.12: minutes for every reader (BIEN-BAN.md) next to the owner's SUMMARY and TASKS. Owner 30/11: the reports carry many internal
// codes; the version that goes out to many readers keeps plain words only. Every string here is made up (no meeting content in git).
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { MeetingRuntime, internalMarks } from '../dist/runtime.js';

test('internal marks: line ids, picture codes, ASR spellings, receipts, loops and flags; dates, quarters and amounts are words', () => {
  assert.deepEqual(internalMarks('Kho số 2 giao 30/11 (#8235), việc T3 và D1, (nghe: kho sô hai), rcpt-0a1b, lặp [×12] ⚠'), ['#8235', 'T3', 'D1', '(nghe: kho sô hai)', 'rcpt-0a1b', '[×12]', '⚠']);
  assert.deepEqual(internalMarks('Chốt giá gói A – hạn 03/12; báo cáo Q4/2026; 20 triệu; chỉ tiêu tháng 12; phòng T-2'), []);
});

test('minutes are saved as BIEN-BAN.md with a revision, and refused while they carry an internal mark', async () => {
  const directory = mkdtempSync(join(tmpdir(), 'personal-meeting-minutes-'));
  const r = new MeetingRuntime(resolve('.'), directory, true); r.mixer = () => {};
  try {
    r.prepare('Họp thử biên bản'); const id = r.session.id;
    assert.throws(() => r.saveMinutes(id, '# Họp thử\n\n- An: giao kho số 2 (#12)', 0), /MINUTES_INTERNAL_MARKS: .*#12/);
    const result = r.saveMinutes(id, '# Họp thử\n\n| Người | Việc | Hạn |\n|---|---|---|\n| An | Giao kho số 2 | 03/12 |', 0);
    assert.equal(result.revision, 1);
    const text = readFileSync(result.path, 'utf8');
    assert.ok(result.path.endsWith('BIEN-BAN.md'));
    assert.match(text, /\| An \| Giao kho số 2 \| 03\/12 \|/);
    assert.match(text, /Biên bản do trợ lý AI soạn từ bản ghi cuộc họp\./);
    assert.throws(() => r.saveMinutes(id, '# Họp thử\n\nbản khác', 0), /REPORT_REVISION_CONFLICT/);
  } finally { await r.close(); rmSync(directory, { recursive: true }); }
});
