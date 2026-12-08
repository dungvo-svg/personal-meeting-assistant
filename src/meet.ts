// `pma meet join <link>` (0.13.14, owner 30/11): the Chrome steps before a meeting are the tool's, not the owner's. tools/meet_join.ps1
// opens the link in the owner's work profile, turns microphone and camera off, joins, turns captions on and keeps the tab in front.
// The Chrome profile is the owner's choice, kept on this machine only (data dir/meet.json): picked once by --profile <folder> or by
// --account <start of the account e-mail>; the e-mail itself is never stored in the repository.
import { spawn, spawnSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

export type ChromeProfile = { dir: string; name: string; account: string };
export function chromeProfiles(localState = join(process.env.LOCALAPPDATA ?? '', 'Google', 'Chrome', 'User Data', 'Local State')): ChromeProfile[] {
  try {
    const cache = JSON.parse(readFileSync(localState, 'utf8'))?.profile?.info_cache ?? {};
    return Object.entries<any>(cache).map(([dir, v]) => ({ dir, name: String(v?.name ?? ''), account: String(v?.user_name ?? '') }));
  } catch { return []; }
}
// The profile to use: the one asked for, else the remembered one. An account prefix must name exactly one profile.
export function pickProfile(profiles: ChromeProfile[], ask: { profile?: string; account?: string }, remembered?: string): { dir?: string; error?: string } {
  if (ask.profile) return profiles.some(p => p.dir === ask.profile) ? { dir: ask.profile } : { error: `MEET_PROFILE_UNKNOWN: không có hồ sơ Chrome "${ask.profile}"` };
  if (ask.account) {
    const key = ask.account.toLowerCase(); const fits = profiles.filter(p => p.account.toLowerCase().startsWith(key));
    if (fits.length === 1) return { dir: fits[0].dir };
    return { error: fits.length ? `MEET_PROFILE_AMBIGUOUS: "${ask.account}" khớp ${fits.length} hồ sơ` : `MEET_PROFILE_UNKNOWN: không hồ sơ nào đăng nhập bằng "${ask.account}…"` };
  }
  if (remembered && profiles.some(p => p.dir === remembered)) return { dir: remembered };
  return { error: 'MEET_PROFILE_NOT_SET: chọn hồ sơ Chrome công việc một lần bằng --account <đầu địa chỉ email> hoặc --profile "<thư mục hồ sơ>"' };
}
const SAY: Record<string, (e: any) => string> = {
  opened: () => 'Đã mở link Meet trong hồ sơ Chrome công việc',
  mic_off: e => `Đã tắt micrô${e.inCall ? ' (trong cuộc gọi)' : ' trước khi vào'}`,
  camera_off: () => 'Đã tắt máy ảnh',
  notice_closed: () => 'Đã đóng thông báo của Meet về máy ảnh/micrô',
  join_pressed: e => `Đã bấm "${e.button}"`,
  waiting_host: () => 'ĐANG CHỜ người tổ chức cho vào phòng',
  waiting_mic_state: () => 'Chờ micrô tắt hẳn rồi mới bấm tham gia',
  captions_menu: () => 'Mở menu phụ đề',
  captions_on: () => 'Đã bật phụ đề (CC)',
  press_failed: e => `Bấm "${e.button}" chưa được, thử lại`,
};
export async function meetJoin(root: string, dataDir: string, link: string, ask: { profile?: string; account?: string; timeout?: number }) {
  const store = join(dataDir, 'meet.json');
  const remembered = (() => { try { return JSON.parse(readFileSync(store, 'utf8')).profileDir as string; } catch { return undefined; } })();
  const picked = pickProfile(chromeProfiles(), ask, remembered);
  if (!picked.dir) throw new Error(picked.error);
  if (picked.dir !== remembered) writeFileSync(store, JSON.stringify({ profileDir: picked.dir }, null, 1), 'utf8');
  const script = join(root, 'tools', 'meet_join.ps1');
  if (!existsSync(script)) throw new Error('MEET_TOOL_MISSING: ' + script);
  return await new Promise<any>(resolve => {
    const child = spawn('powershell', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', script, '-Link', link, '-ProfileDir', picked.dir!, '-TimeoutSec', String(ask.timeout ?? 180)], { windowsHide: true });
    let buffer = ''; let result: any = null;
    child.stdout.setEncoding('utf8');
    child.stdout.on('data', chunk => {
      buffer += chunk; let at;
      while ((at = buffer.indexOf('\n')) >= 0) {
        const line = buffer.slice(0, at).trim(); buffer = buffer.slice(at + 1); if (!line) continue;
        try { const e = JSON.parse(line); if (e.event === 'result') result = e; else if (SAY[e.event] && e.event !== 'waiting_mic_state') console.log('MEET: ' + SAY[e.event](e)); } catch { /* not ours */ }
      }
    });
    child.on('close', () => resolve(result ?? { ok: false, error: 'MEET_TOOL_NO_RESULT' }));
  });
}

// Chrome stops painting a window's video while other windows fully cover it (native window occlusion), so the screen watcher gets
// black share frames whenever the owner works in another app (meetings 03/12, 07/12, 08/12). tools/chrome_flags.ps1 checks whether the
// running Chrome has `--disable-features=CalculateNativeWinOcclusion`, adds it to the user's Chrome shortcuts and creates the user's own
// "Chrome - hop PMA" Start-menu shortcut with it (a Chrome pinned from its window has no .lnk to edit), all backed up for --undo. It never closes or restarts Chrome: the flag holds from the next time Chrome is opened from a shortcut.
export function chromeFlags(root: string, mode: 'check' | 'setup' | 'dry-run' | 'undo', backupDir?: string): any {
  if (process.env.PMA_TEST_MODE === '1' && !process.env.PMA_CHROME_FLAGS_ROOTS) return { skipped: 'test mode' };
  const script = join(root, 'tools', 'chrome_flags.ps1');
  if (!existsSync(script)) return { error: 'CHROME_FLAGS_TOOL_MISSING: ' + script };
  const args = ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', script,
    ...(mode === 'check' ? ['-Check'] : mode === 'undo' ? ['-Undo'] : ['-Setup', ...(mode === 'dry-run' ? ['-DryRun'] : [])]),
    ...(mode !== 'check' && backupDir ? ['-BackupDir', backupDir] : []),
    ...(process.env.PMA_CHROME_FLAGS_ROOTS ? ['-Roots', process.env.PMA_CHROME_FLAGS_ROOTS] : [])];
  const r = spawnSync('powershell', args, { encoding: 'utf8', windowsHide: true, timeout: 60000 });
  const line = String(r.stdout ?? '').split(/\r?\n/).map(l => l.trim()).filter(l => l.startsWith('{')).pop();
  if (!line) return { error: `CHROME_FLAGS_NO_RESULT: ${String(r.stderr ?? '').trim().slice(0, 200) || r.error?.message || 'không có kết quả'}` };
  try { return JSON.parse(line); } catch { return { error: 'CHROME_FLAGS_BAD_RESULT: ' + line.slice(0, 200) }; }
}
