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
