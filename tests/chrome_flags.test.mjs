// tools/chrome_flags.ps1 (0.13.17): the flag that keeps Chrome painting a covered window. Tests only touch fake shortcuts made in a
// temp folder (-Roots) and pure functions; never the real Start menu, taskbar, desktop, or a running Chrome.
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, rmSync, existsSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const script = join(process.cwd(), 'tools', 'chrome_flags.ps1');
const hasPowerShell = process.platform === 'win32' && spawnSync('powershell', ['-NoProfile', '-Command', '1'], { encoding: 'utf8' }).status === 0;
const T = { skip: !hasPowerShell && 'needs Windows PowerShell' };
const q = (s) => `'${String(s).replace(/'/g, "''")}'`;
const psRun = (command) => {
  const r = spawnSync('powershell', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-Command', `[Console]::OutputEncoding=[Text.Encoding]::UTF8; ${command}`], { encoding: 'utf8', timeout: 60000 });
  assert.equal(r.status, 0, r.stderr || r.stdout);
  return r.stdout.trim();
};
const lib = (body) => JSON.parse(psRun(`. ${q(script)} -Library; ${body}`));
const tool = (args) => JSON.parse(psRun(`& ${q(script)} ${args}`));
const CHROME = 'C:\\Fake\\Google\\Chrome\\Application\\chrome.exe';
const mkLnk = (path, target, args) => psRun(`$l = (New-Object -ComObject WScript.Shell).CreateShortcut(${q(path)}); $l.TargetPath = ${q(target)}; $l.Arguments = ${q(args)}; $l.Save()`);
const argsOf = (path) => psRun(`(New-Object -ComObject WScript.Shell).CreateShortcut(${q(path)}).Arguments`);

test('merge of shortcut arguments: append, merge into an existing list, skip when present', T, () => {
  const cases = ['', '--profile-directory="Profile 5"', '--disable-features=Foo', '--disable-features=Foo,Bar --profile-directory=X', '--disable-features=Foo,CalculateNativeWinOcclusion', '--disable-features=CalculateNativeWinOcclusion'];
  const got = lib(`$d = ConvertFrom-Json ${q(JSON.stringify(cases))}; @($d | ForEach-Object { $r = Merge-ChromeArgs $_; if ($null -eq $r) { '#skip' } else { $r } }) | ConvertTo-Json -Compress`);
  assert.deepEqual(got, [
    '--disable-features=CalculateNativeWinOcclusion',
    '--profile-directory="Profile 5" --disable-features=CalculateNativeWinOcclusion',
    '--disable-features=Foo,CalculateNativeWinOcclusion',
    '--disable-features=Foo,Bar,CalculateNativeWinOcclusion --profile-directory=X',
    '#skip', '#skip',
  ]);
});

test('running Chrome command line: flagged only when --disable-features lists the flag', T, () => {
  const got = lib(`@((Test-ChromeFlagged '"C:\\x\\chrome.exe" --disable-features=A,CalculateNativeWinOcclusion'), (Test-ChromeFlagged '"C:\\x\\chrome.exe" --profile-directory=Default'), (Test-ChromeFlagged '')) | ConvertTo-Json -Compress`);
  assert.deepEqual(got, [true, false, false]);
});

test('-Check emits one JSON object with running, flagged, commandLine (reads processes only)', T, () => {
  const r = tool('-Check');
  assert.equal(typeof r.running, 'boolean');
  assert.equal(typeof r.flagged, 'boolean');
  assert.ok('commandLine' in r);
});

test('-Setup -DryRun changes nothing; -Setup backs up and edits only Chrome shortcuts; -Undo restores', T, () => {
  const dir = mkdtempSync(join(tmpdir(), 'pma-chrome-flags-'));
  try {
    const roots = join(dir, 'roots'); mkdirSync(join(roots, 'sub'), { recursive: true });
    const a = join(roots, 'a.lnk'), b = join(roots, 'sub', 'b.lnk'), c = join(roots, 'c.lnk'), other = join(roots, 'notepad.lnk');
    mkLnk(a, CHROME, '--profile-directory="Profile 5"');
    mkLnk(b, CHROME, '--disable-features=Foo');
    mkLnk(c, CHROME, '--disable-features=CalculateNativeWinOcclusion');
    mkLnk(other, 'C:\\Windows\\notepad.exe', '');
    const backup = join(dir, 'backup');
    const common = `-Roots ${q(roots)} -ChromeExe ${q(CHROME)}`;
    const own = join(roots, 'Chrome - hop PMA.lnk');

    const dry = tool(`-Setup -DryRun ${common} -BackupDir ${q(backup)}`);
    assert.equal(dry.changed.length, 2);
    assert.equal(dry.skipped.length, 1);
    assert.equal(dry.backupDir, backup);
    assert.equal(argsOf(a), '--profile-directory="Profile 5"');
    assert.equal(existsSync(backup), false);
    assert.equal(dry.created, own); assert.equal(existsSync(own), false);

    const done = tool(`-Setup ${common} -BackupDir ${q(backup)}`);
    assert.deepEqual(done.changed.map(x => [x.path.split('\\').pop(), x.before, x.after]).sort(), [
      ['a.lnk', '--profile-directory="Profile 5"', '--profile-directory="Profile 5" --disable-features=CalculateNativeWinOcclusion'],
      ['b.lnk', '--disable-features=Foo', '--disable-features=Foo,CalculateNativeWinOcclusion'],
    ]);
    assert.equal(argsOf(a), '--profile-directory="Profile 5" --disable-features=CalculateNativeWinOcclusion');
    assert.equal(argsOf(b), '--disable-features=Foo,CalculateNativeWinOcclusion');
    assert.equal(argsOf(c), '--disable-features=CalculateNativeWinOcclusion');
    assert.equal(argsOf(other), '');
    const manifest = JSON.parse(readFileSync(join(backup, 'manifest.json'), 'utf8'));
    // the user's own shortcut (the taskbar Chrome of a real machine has no .lnk to edit): created with the flag, recorded for undo
    assert.equal(done.created, own); assert.equal(argsOf(own), '--disable-features=CalculateNativeWinOcclusion');
    assert.equal(manifest.length, 3);
    for (const m of manifest) assert.ok(m.created ? existsSync(m.created) : existsSync(m.backup));

    // a second run finds nothing more to change
    const again = tool(`-Setup ${common} -BackupDir ${q(join(dir, 'backup2'))}`);
    assert.equal(again.changed.length, 0); assert.equal(again.created, null); assert.equal(again.createSkipped, 'already there');

    const undo = tool(`-Undo -BackupDir ${q(backup)}`);
    assert.equal(undo.restored.length, 2); assert.deepEqual(undo.removed, [own]); assert.equal(existsSync(own), false);
    assert.equal(argsOf(a), '--profile-directory="Profile 5"');
    assert.equal(argsOf(b), '--disable-features=Foo');
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

test('-Undo without a manifest fails instead of guessing', T, () => {
  const dir = mkdtempSync(join(tmpdir(), 'pma-chrome-flags-'));
  try {
    const r = spawnSync('powershell', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', script, '-Undo', '-BackupDir', dir], { encoding: 'utf8', timeout: 60000 });
    assert.notEqual(r.status, 0);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});
