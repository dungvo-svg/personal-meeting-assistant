// Usage log (0.13.17): every AI assistant must keep its own log of how many times it was used and how many lines it handled
// (company rule on AI-assistant reports, 29/11/2026: counts only; without a log an assistant stays at the lowest level).
// One JSON line per event in the data dir (never in git). Counts and the owner's name only: no meeting text, no attendee list.
import { appendFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

export type UsageEvent = { at: string; kind: 'meeting' | 'summary' | 'tasks' | 'minutes' | 'meet_join'; sessionId?: string; me?: string; profile?: string; minutes?: number; lines?: number; count?: number; chars?: number; ok?: boolean };
const file = (dataDir: string) => join(dataDir, 'usage', 'usage-log.jsonl');

// Never breaks the command it follows: a log that cannot be written is skipped.
export function logUsage(dataDir: string, event: Omit<UsageEvent, 'at'>, now = new Date()) {
  try { mkdirSync(join(dataDir, 'usage'), { recursive: true }); appendFileSync(file(dataDir), JSON.stringify({ at: now.toISOString(), ...event }) + '\n', 'utf8'); return true; }
  catch { return false; }
}
export function readUsage(dataDir: string): UsageEvent[] {
  if (!existsSync(file(dataDir))) return [];
  return readFileSync(file(dataDir), 'utf8').split('\n').filter(Boolean).flatMap(line => { try { return [JSON.parse(line)]; } catch { return []; } });
}
// Laos time (UTC+7) for days and months, as the company counts working days.
const laoDay = (iso: string) => new Date(new Date(iso).getTime() + 7 * 3600000).toISOString().slice(0, 10);

// One month: meetings (latest record per session), days with use, minutes, lines handled, reports written, tasks recorded.
export function usageReport(events: UsageEvent[], month: string) {
  const inMonth = events.filter(e => laoDay(e.at).startsWith(month));
  const latest = <T extends UsageEvent>(kind: UsageEvent['kind']) => {
    const by = new Map<string, UsageEvent>();
    for (const e of inMonth) if (e.kind === kind) by.set(e.sessionId ?? e.at, e);
    return [...by.values()] as T[];
  };
  const meetings = latest('meeting'); const summaries = latest('summary'); const minutes = latest('minutes'); const tasks = latest('tasks');
  const joins = inMonth.filter(e => e.kind === 'meet_join');
  const days = [...new Set(inMonth.map(e => laoDay(e.at)))].sort();
  const users = [...new Set(inMonth.map(e => e.me).filter(Boolean))] as string[];
  const profiles: Record<string, number> = {};
  for (const m of meetings) { const k = m.profile || '(không hồ sơ)'; profiles[k] = (profiles[k] ?? 0) + 1; }
  return {
    month, users, days: days.length, dayList: days,
    meetings: meetings.length, meetingMinutes: meetings.reduce((n, m) => n + (m.minutes ?? 0), 0), lines: meetings.reduce((n, m) => n + (m.lines ?? 0), 0),
    summaries: summaries.length, minutesWritten: minutes.length, taskLists: tasks.length, tasks: tasks.reduce((n, t) => n + (t.count ?? 0), 0),
    meetJoins: joins.length, meetJoinsOk: joins.filter(j => j.ok).length, byProfile: profiles,
  };
}
export function usageText(r: ReturnType<typeof usageReport>) {
  return [
    `NHẬT KÝ SỬ DỤNG trợ lý họp — tháng ${r.month} (chỉ số đếm)`,
    `Người dùng: ${r.users.join(', ') || 'chưa ghi tên'} · số ngày có thao tác: ${r.days}`,
    `Buổi họp đã theo dõi: ${r.meetings} (${r.meetingMinutes} phút) · dòng chữ đã xử lý: ${r.lines}`,
    `Đầu ra: SUMMARY ${r.summaries} · biên bản ${r.minutesWritten} · danh sách việc ${r.taskLists} (${r.tasks} việc)`,
    `Tự vào Google Meet: ${r.meetJoinsOk}/${r.meetJoins} lần thành công`,
    `Theo loại họp: ${Object.entries(r.byProfile).map(([k, v]) => `${k} ${v}`).join(' · ') || 'chưa có'}`,
    `Ngày có thao tác: ${r.dayList.join(', ') || 'chưa có'}`,
  ].join('\n');
}
