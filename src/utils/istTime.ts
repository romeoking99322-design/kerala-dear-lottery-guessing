import type { Timestamp } from 'firebase/firestore';

const IST_OFFSET_MS = 330 * 60 * 1000;

/**
 * Returns the current calendar date key (YYYY-MM-DD) in Indian Standard Time (Asia/Kolkata, UTC+05:30).
 */
export function getIstDayKey(date: Date = new Date()): string {
  const istTime = new Date(date.getTime() + IST_OFFSET_MS);
  const y = istTime.getUTCFullYear();
  const m = String(istTime.getUTCMonth() + 1).padStart(2, '0');
  const d = String(istTime.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Returns the UTC epoch milliseconds of the latest 12:00 AM midnight in IST (Asia/Kolkata).
 */
export function getIstMidnightStartMs(date: Date = new Date()): number {
  const istTime = new Date(date.getTime() + IST_OFFSET_MS);
  const istMidnightUtc = Date.UTC(
    istTime.getUTCFullYear(),
    istTime.getUTCMonth(),
    istTime.getUTCDate(),
    0,
    0,
    0,
    0,
  );
  return istMidnightUtc - IST_OFFSET_MS;
}

/**
 * Checks whether a chat message belongs to the active IST day (since 12:00 AM IST today).
 */
export function isMessageFromTodayIst(
  msg: { dayKey?: string; createdAt?: Timestamp | null },
  currentDayKey: string,
  midnightStartMs: number,
): boolean {
  if (msg.createdAt && typeof msg.createdAt.toMillis === 'function') {
    return msg.createdAt.toMillis() >= midnightStartMs;
  }
  if (msg.dayKey && /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(msg.dayKey)) {
    return msg.dayKey === currentDayKey;
  }
  return true;
}
