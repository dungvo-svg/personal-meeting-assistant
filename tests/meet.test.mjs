// 0.13.14: `pma meet join` picks the owner's work Chrome profile; the join script never turns the microphone on. Made-up profiles.
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { chromeProfiles, pickProfile } from '../dist/meet.js';

const PROFILES = [{ dir: 'Default', name: 'Nhà', account: '' }, { dir: 'Profile 2', name: 'Cá nhân', account: 'an.tran@example.com' }, { dir: 'Profile 5', name: 'Công việc', account: 'an.tran@company.example' }];

test('profile: asked by folder, by account start, or remembered; unknown or ambiguous is refused', () => {
  assert.deepEqual(pickProfile(PROFILES, { profile: 'Profile 5' }), { dir: 'Profile 5' });
  assert.deepEqual(pickProfile(PROFILES, { account: 'an.tran@company' }), { dir: 'Profile 5' });
  assert.match(pickProfile(PROFILES, { account: 'an.tran' }).error, /MEET_PROFILE_AMBIGUOUS/);
  assert.match(pickProfile(PROFILES, { profile: 'Profile 9' }).error, /MEET_PROFILE_UNKNOWN/);
  assert.deepEqual(pickProfile(PROFILES, {}, 'Profile 2'), { dir: 'Profile 2' });
  assert.match(pickProfile(PROFILES, {}).error, /MEET_PROFILE_NOT_SET/);
  assert.match(pickProfile(PROFILES, {}, 'Profile 9').error, /MEET_PROFILE_NOT_SET/);
});

test('profiles are read from Chrome Local State', () => {
  const dir = mkdtempSync(join(tmpdir(), 'pma-meet-'));
  try {
    const file = join(dir, 'Local State');
    writeFileSync(file, JSON.stringify({ profile: { info_cache: { 'Profile 5': { name: 'Công việc', user_name: 'an.tran@company.example' } } } }));
    assert.deepEqual(chromeProfiles(file), [{ dir: 'Profile 5', name: 'Công việc', account: 'an.tran@company.example' }]);
    assert.deepEqual(chromeProfiles(join(dir, 'missing')), []);
  } finally { rmSync(dir, { recursive: true }); }
});

test('join script: presses only "turn off" for microphone and camera, joins only with the microphone off, never leaves or records', () => {
  const script = readFileSync('tools/meet_join.ps1', 'utf8');
  assert.match(script, /\$MIC_OFF\s+= '\^\(Tắt micrô\|Turn off microphone\)'/);
  assert.match(script, /if \(\$join -and -not \$state\.joinPressed -and \$micIsOff\)/);
  // The microphone-on label is only read (to know it is off), never pressed.
  assert.doesNotMatch(script, /-match \$MIC_ON[^\n]*Press/);
  for (const banned of ['Rời khỏi cuộc gọi.*Press', 'Ghi lại', 'Record', 'Thêm người', 'Add people'])
    assert.doesNotMatch(script, new RegExp(`Press[^\\n]*${banned}|${banned}[^\\n]*Press`));
  // Buttons come from the Meet page only: the window's own "Đóng" closed the window in the first real try (30/11).
  assert.match(script, /\$page = Get-MeetPage \$tab\.root/);
  assert.match(script, /\$buttons = @\(Get-Elements \$page/);
});

// 0.13.16 (real meeting 01/12): a Meet room created from a calendar event names its tab after the event ("Meet - <title>"), so the
// meeting code is not in the tab name; the join script found no tab and every retry opened one more. Made-up titles.
import { spawnSync } from 'node:child_process';
const hasPowerShell = process.platform === 'win32' && spawnSync('powershell', ['-NoProfile', '-Command', '1'], { encoding: 'utf8' }).status === 0;
test('join script: a tab named with the code is this meeting; a calendar-titled Meet tab only when its URL holds the code', { skip: !hasPowerShell }, () => {
  const script = join(process.cwd(), 'tools', 'meet_join.ps1').replace(/'/g, "''");
  const body = [
    "Test-MeetTabName 'Meet - abc-defg-hij - Google Chrome' 'abc-defg-hij'",
    "Test-MeetTabName 'Meet - Họp kế toán (An, Bình) - Google Chrome' 'abc-defg-hij'",
    "Test-MeetTabName 'Meet – Weekly sync' 'abc-defg-hij'",
    "Test-MeetTabName 'WhatsApp - Google Chrome' 'abc-defg-hij'",
    "Test-MeetTabName 'Google Meet' 'abc-defg-hij'",
    "Test-MeetUrl 'https://meet.google.com/abc-defg-hij?authuser=1' 'abc-defg-hij'",
    "Test-MeetUrl 'https://meet.google.com/abc-defg-hij' 'abc-defg-hij'",
    "Test-MeetUrl 'https://meet.google.com/abc-defg-hijk' 'abc-defg-hij'",
    "Test-MeetUrl 'https://meet.google.com/xyz-defg-hij' 'abc-defg-hij'",
    "Test-MeetUrl '' 'abc-defg-hij'",
  ].map(c => `"$(${c})"`).join('; ');
  const r = spawnSync('powershell', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-Command', `[Console]::OutputEncoding=[Text.Encoding]::UTF8; . '${script}' -Library; ${body}`], { encoding: 'utf8', timeout: 60000 });
  assert.equal(r.status, 0, r.stderr);
  assert.deepEqual(r.stdout.trim().split(/\r?\n/), ['code', 'titled', 'titled', '', '', 'True', 'True', 'False', 'False', 'False']);
});
test('join script: an open tab is found by name or, for a calendar-titled tab, by its page URL before a new one is opened', () => {
  const script = readFileSync('tools/meet_join.ps1', 'utf8');
  assert.match(script, /\$front -eq 'titled' -and \(Test-MeetUrl \(Get-PageUrl \$root\) \$code\)/);
  assert.match(script, /if \(Test-MeetUrl \(Get-PageUrl \$c\.root\) \$code\)/);
});
test('join script: captions step - report only when on or out of tries, press only when the page offers it, wait otherwise (0.13.17)', { skip: !hasPowerShell && 'needs Windows PowerShell' }, () => {
  const script = join(process.cwd(), 'tools', 'meet_join.ps1').replace(/'/g, "''");
  const body = [
    'Get-CaptionStep $true 0 $false $false 0',
    'Get-CaptionStep $false 6 $true $false 0',
    'Get-CaptionStep $false 3 $true $true 0',
    'Get-CaptionStep $false 3 $false $true 0',
    'Get-CaptionStep $false 5 $false $false 2',
    'Get-CaptionStep $false 5 $false $false 8',
  ].map(c => `"$(${c})"`).join('; ');
  const r = spawnSync('powershell', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-Command', `[Console]::OutputEncoding=[Text.Encoding]::UTF8; . '${script}' -Library; ${body}`], { encoding: 'utf8', timeout: 60000 });
  assert.equal(r.status, 0, r.stderr);
  assert.deepEqual(r.stdout.trim().split(/\r?\n/), ['done', 'done', 'press', 'menu', 'wait', 'done']);
  assert.match(readFileSync('tools/meet_join.ps1', 'utf8'), /Start-Sleep -Milliseconds 1500/);
});
