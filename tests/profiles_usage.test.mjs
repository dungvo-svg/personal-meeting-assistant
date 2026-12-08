// 0.13.17: meeting profiles, the usage log, and `pma start` refusing --help / unknown flags before any session exists.
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, existsSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { DEFAULTS, effective, fold, loadProfiles, matchProfile, profileLine, profileOfSession, rememberForSession, removeProfile, setProfile } from '../dist/profiles.js';
import { logUsage, readUsage, usageReport, usageText } from '../dist/usage.js';

const dir = () => mkdtempSync(join(tmpdir(), 'pma-prof-'));

test('defaults: Vietnamese and Lao (no Thai), 20 s batches, screen and Doc on, no background translation', () => {
  const e = effective();
  assert.deepEqual(e.languages, ['vi', 'lo']);
  assert.equal(e.batch, 20); assert.equal(e.screen, true); assert.equal(e.doc, true); assert.equal(e.translate, false);
  assert.match(profileLine(e), /mặc định của chủ máy/);
  assert.deepEqual([...DEFAULTS.languages], ['vi', 'lo']);
});

test('set, change, match by title words without marks, remove', () => {
  const d = dir();
  setProfile(d, 'Đấu thầu', { match: 'thầu bệnh viện,gói thầu', languages: 'vi,lo', doc: 'on', mine: 'nhóm A', note: 'giao việc theo nhóm hàng' });
  setProfile(d, 'Đào tạo', { match: 'đào tạo', languages: 'vi', screen: 'off', doc: 'off' });
  assert.equal(loadProfiles(d).length, 2);
  const p = matchProfile(loadProfiles(d), { title: 'Hop THAU benh vien sang thu ba' });
  assert.equal(p?.name, 'Đấu thầu');
  assert.equal(matchProfile(loadProfiles(d), { title: 'Đào tạo nhân viên mới' })?.name, 'Đào tạo');
  assert.equal(matchProfile(loadProfiles(d), { title: 'Họp giao ban' }), undefined);
  // only the fields given change; a note is added, not replacing the earlier ones
  setProfile(d, 'đấu thầu', { batch: '60', note: 'chia sẻ bảng giá' });
  const again = loadProfiles(d).find(x => x.name === 'Đấu thầu');
  assert.equal(again.batch, 60); assert.deepEqual(again.languages, ['vi', 'lo']); assert.deepEqual(again.notes, ['giao việc theo nhóm hàng', 'chia sẻ bảng giá']);
  assert.equal(effective(loadProfiles(d).find(x => x.name === 'Đào tạo')).screen, false);
  removeProfile(d, 'Đào tạo');
  assert.equal(loadProfiles(d).length, 1);
  assert.throws(() => removeProfile(d, 'không có'), /PROFILE_UNKNOWN/);
});

test('match words are whole words only, the longest wins', () => {
  const list = [{ name: 'ngắn', match: ['bán'] }, { name: 'dài', match: ['bán hàng app'] }, { name: 'mã', match: ['abc-defg-hij'] }];
  assert.equal(matchProfile(list, { title: 'Họp bán hàng app tuần' })?.name, 'dài');
  assert.equal(matchProfile(list, { title: 'Họp bánh' }), undefined);
  assert.equal(matchProfile(list, { title: 'x', link: 'https://meet.google.com/abc-defg-hij' })?.name, 'mã');
  assert.equal(fold('Đấu  Thầu'), 'dau thau');
});

test('bad values are refused', () => {
  const d = dir();
  assert.throws(() => setProfile(d, 'x', { languages: 'vi,en' }), /PROFILE_BAD_VALUE/);
  assert.throws(() => setProfile(d, 'x', { batch: '2' }), /PROFILE_BAD_VALUE/);
  assert.throws(() => setProfile(d, 'x', { doc: 'maybe' }), /PROFILE_BAD_VALUE/);
  assert.throws(() => setProfile(d, '  ', {}), /PROFILE_NAME_REQUIRED/);
});

test('the profile of a meeting is remembered for listen / meet join; unknown session gives the defaults', () => {
  const d = dir();
  rememberForSession(d, 'abc-123', effective({ name: 'p', screen: false }));
  assert.equal(profileOfSession(d, 'abc-123').screen, false);
  assert.equal(profileOfSession(d, 'nope').screen, true);
});

test('usage log: counts per month, latest record per meeting, Laos days', () => {
  const d = dir();
  const at = iso => new Date(iso);
  logUsage(d, { kind: 'meet_join', sessionId: 's1', me: 'Chủ', ok: true }, at('2026-12-08T02:10:00Z'));
  logUsage(d, { kind: 'meeting', sessionId: 's1', me: 'Chủ', profile: 'Đấu thầu', minutes: 11, lines: 103 }, at('2026-12-08T02:22:00Z'));
  logUsage(d, { kind: 'summary', sessionId: 's1', chars: 900 }, at('2026-12-08T02:30:00Z'));
  logUsage(d, { kind: 'tasks', sessionId: 's1', count: 8 }, at('2026-12-08T02:31:00Z'));
  logUsage(d, { kind: 'tasks', sessionId: 's1', count: 9 }, at('2026-12-08T02:35:00Z')); // saved again: the latest counts
  logUsage(d, { kind: 'minutes', sessionId: 's1' }, at('2026-12-08T02:36:00Z'));
  // 30/11 23:30 UTC is 01/12 in Laos
  logUsage(d, { kind: 'meeting', sessionId: 's2', me: 'Chủ', minutes: 40, lines: 300 }, at('2026-11-30T23:30:00Z'));
  logUsage(d, { kind: 'meeting', sessionId: 's0', minutes: 5, lines: 10 }, at('2026-11-20T03:00:00Z'));
  const r = usageReport(readUsage(d), '2026-12');
  assert.equal(r.meetings, 2); assert.equal(r.lines, 403); assert.equal(r.meetingMinutes, 51);
  assert.equal(r.tasks, 9); assert.equal(r.taskLists, 1); assert.equal(r.summaries, 1); assert.equal(r.minutesWritten, 1);
  assert.equal(r.days, 2); assert.deepEqual(r.dayList, ['2026-12-01', '2026-12-08']);
  assert.equal(r.meetJoinsOk, 1); assert.deepEqual(r.users, ['Chủ']);
  assert.deepEqual(r.byProfile, { 'Đấu thầu': 1, '(không hồ sơ)': 1 });
  assert.match(usageText(r), /Buổi họp đã theo dõi: 2 \(51 phút\)/);
  assert.equal(usageReport(readUsage(d), '2026-11').meetings, 1);
});

test('usage log never throws when it cannot write', () => {
  assert.equal(logUsage(join(tmpdir(), 'pma-no-such', '\u0000bad'), { kind: 'meeting' }), false);
});

const cli = (args, env = {}) => spawnSync(process.execPath, ['dist/cli.js', ...args], { encoding: 'utf8', env: { ...process.env, PMA_TEST_MODE: '1', ...env } });

test('pma start --help, -h and a misspelled flag print help or refuse, and never open a meeting', () => {
  const d = dir();
  for (const args of [['start', '--help'], ['start', '-h'], ['help', 'start']]) {
    const r = cli(args, { PMA_DATA_DIR: d });
    assert.equal(r.status, 0, r.stderr); assert.match(r.stdout, /MỞ PHIÊN HỌP THẬT/);
  }
  const bad = cli(['start', '--titel', 'x'], { PMA_DATA_DIR: d });
  assert.equal(bad.status, 1); assert.match(bad.stdout, /START_UNKNOWN_FLAG: --titel/);
  const missing = cli(['start', '--profile', 'không có'], { PMA_DATA_DIR: d });
  assert.equal(missing.status, 1); assert.match(missing.stdout, /PROFILE_UNKNOWN/);
  // nothing but (at most) the profile store: no session, no daemon, no audio folder
  assert.deepEqual(readdirSync(d).filter(f => f !== 'meeting-profiles.json'), []);
  assert.equal(existsSync(join(d, 'audio')), false);
});
