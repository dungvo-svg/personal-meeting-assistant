// Meeting profiles (0.13.17, owner 08/12): what a meeting of each kind turns on, remembered on this machine (data dir, never in git).
// The owner's words: "remember each place's habits so the configuration follows the kind of meeting; a project known to have no Lao
// can turn off what it does not use". A profile is matched from the meeting's title, agenda or link; flags given to `pma start` win.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

export type MeetingProfile = {
  name: string;
  match?: string[];       // words of the title/agenda, or a Meet code / Zoom id, that pick this profile
  languages?: string[];   // vi, lo, th
  batch?: number;         // seconds per batch of the central follow
  doc?: boolean;          // shared Claude Doc written live
  screen?: boolean;       // screen watcher starts by itself
  translate?: boolean;    // background raw translation agent
  purpose?: string;       // thong-bao | huong-dan | giao-viec | ban-quyet-dinh
  mine?: string;          // whose tasks the owner wants split out first ("my group")
  share?: string;         // where the minutes link is drafted to (a chat id); a draft only, sent by the owner
  app?: string;           // the project on the company app the meeting is logged under
  notes?: string[];       // habits learned at earlier meetings, one line each
  updated?: string;
};

// The owner's defaults for every meeting (08/12): screen watched, Doc live, 20 s batches, Lao kept, Thai not turned on.
export const DEFAULTS = { languages: ['vi', 'lo'], batch: 20, doc: true, screen: true, translate: false } as const;
export type Effective = Omit<MeetingProfile, 'languages' | 'batch' | 'doc' | 'screen' | 'translate'> & { languages: string[]; batch: number; doc: boolean; screen: boolean; translate: boolean; from: string; me?: string };

const file = (dataDir: string) => join(dataDir, 'meeting-profiles.json');
export function loadProfiles(dataDir: string): MeetingProfile[] {
  try { const list = JSON.parse(readFileSync(file(dataDir), 'utf8')); return Array.isArray(list) ? list.filter(p => p && typeof p.name === 'string') : []; }
  catch { return []; }
}
function store(dataDir: string, list: MeetingProfile[]) {
  mkdirSync(dataDir, { recursive: true });
  writeFileSync(file(dataDir), JSON.stringify(list, null, 1), 'utf8');
}
// Lower case, no Vietnamese marks, single spaces: "Họp Thầu BV" and "hop thau bv" are the same words.
export const fold = (text: string) => text.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'd').toLowerCase().replace(/\s+/g, ' ').trim();

// The profile whose longest match word is found in the meeting's text; none when nothing matches.
export function matchProfile(list: MeetingProfile[], meeting: { title?: string; agenda?: string; link?: string }): MeetingProfile | undefined {
  const text = fold([meeting.title, meeting.agenda?.slice(0, 2000), meeting.link].filter(Boolean).join(' \n '));
  let best: { p: MeetingProfile; len: number } | undefined;
  for (const p of list) for (const word of p.match ?? []) {
    const w = fold(word); if (w.length < 3) continue;
    const at = text.indexOf(w);
    if (at < 0) continue;
    // whole words only: "bv" alone would match inside other words
    const before = at === 0 ? ' ' : text[at - 1]; const after = text[at + w.length] ?? ' ';
    if (/[a-z0-9]/.test(before) || /[a-z0-9]/.test(after)) continue;
    if (!best || w.length > best.len) best = { p, len: w.length };
  }
  return best?.p;
}
export function effective(p?: MeetingProfile): Effective {
  return { ...DEFAULTS, ...(p ?? {}), languages: p?.languages?.length ? p.languages : [...DEFAULTS.languages], batch: p?.batch ?? DEFAULTS.batch, doc: p?.doc ?? DEFAULTS.doc, screen: p?.screen ?? DEFAULTS.screen, translate: p?.translate ?? DEFAULTS.translate, name: p?.name ?? '', from: p ? `hồ sơ "${p.name}"` : 'mặc định của chủ máy' } as Effective;
}
const onOff = (v: boolean) => v ? 'BẬT' : 'TẮT';
export function profileLine(e: Effective) {
  return `HỒ SƠ HỌP (${e.from}): tiếng ${e.languages.join(', ')} · lô ${e.batch} giây · canh màn hình ${onOff(e.screen)} · Claude Doc ${onOff(e.doc)} · dịch nền ${onOff(e.translate)}`
    + (e.purpose ? ` · mục đích ${e.purpose}` : '') + (e.mine ? ` · tách việc của: ${e.mine}` : '') + (e.app ? ` · dự án app: ${e.app}` : '') + (e.share ? ' · có nơi soạn nháp gửi biên bản' : '')
    + (e.notes?.length ? `\nTHÓI QUEN ĐÃ GHI: ${e.notes.join(' | ')}` : '');
}

const bool = (value: string, what: string) => {
  const v = fold(value);
  if (['on', 'bat', 'true', '1', 'yes'].includes(v)) return true;
  if (['off', 'tat', 'false', '0', 'no'].includes(v)) return false;
  throw new Error(`PROFILE_BAD_VALUE: --${what} nhận on|off (bật|tắt)`);
};
// `pma profile set <name> [...]`: creates or changes one profile; only the fields given change. --note adds one habit line.
export function setProfile(dataDir: string, name: string, flags: Record<string, string>, now = new Date()): MeetingProfile {
  if (!name?.trim()) throw new Error('PROFILE_NAME_REQUIRED: pma profile set <tên> [--match "từ1,từ2"] …');
  const list = loadProfiles(dataDir);
  const old = list.find(p => fold(p.name) === fold(name));
  const p: MeetingProfile = old ? { ...old } : { name: name.trim() };
  if (flags.match !== undefined) p.match = flags.match.split(',').map(s => s.trim()).filter(Boolean);
  if (flags.languages !== undefined) {
    const langs = [...new Set(flags.languages.split(',').map(s => s.trim()).filter(Boolean))];
    if (!langs.length || langs.some(l => !['vi', 'lo', 'th'].includes(l))) throw new Error('PROFILE_BAD_VALUE: --languages chỉ nhận vi, lo, th');
    p.languages = langs;
  }
  if (flags.batch !== undefined) { const n = Number(flags.batch); if (!(n >= 5 && n <= 120)) throw new Error('PROFILE_BAD_VALUE: --batch là số giây 5–120'); p.batch = n; }
  for (const key of ['doc', 'screen', 'translate'] as const) if (flags[key] !== undefined) p[key] = bool(flags[key], key);
  for (const [flag, key] of [['purpose', 'purpose'], ['mine', 'mine'], ['share', 'share'], ['app', 'app']] as const) if (flags[flag] !== undefined) { const v = flags[flag] === 'true' ? '' : flags[flag].trim(); if (v) p[key] = v; else delete p[key]; }
  if (flags.note !== undefined && flags.note !== 'true' && flags.note.trim()) p.notes = [...(p.notes ?? []).filter(n => n !== flags.note.trim()), flags.note.trim()].slice(-20);
  p.updated = now.toISOString();
  store(dataDir, [...list.filter(x => x !== old), p]);
  return p;
}
export function removeProfile(dataDir: string, name: string) {
  const list = loadProfiles(dataDir); const keep = list.filter(p => fold(p.name) !== fold(name ?? ''));
  if (keep.length === list.length) throw new Error(`PROFILE_UNKNOWN: không có hồ sơ "${name}"`);
  store(dataDir, keep); return { removed: name };
}
// The profile in use by one meeting, kept so `listen` and `meet join` know whether to start the screen watcher.
const sessionFile = (dataDir: string, sessionId: string) => join(dataDir, 'session-profiles', `${sessionId.replace(/[^\w-]/g, '')}.json`);
export function rememberForSession(dataDir: string, sessionId: string, e: Effective) {
  mkdirSync(join(dataDir, 'session-profiles'), { recursive: true });
  writeFileSync(sessionFile(dataDir, sessionId), JSON.stringify(e, null, 1), 'utf8');
}
export function profileOfSession(dataDir: string, sessionId?: string): Effective {
  if (sessionId && existsSync(sessionFile(dataDir, sessionId))) { try { return JSON.parse(readFileSync(sessionFile(dataDir, sessionId), 'utf8')); } catch { /* fall through */ } }
  return effective();
}
