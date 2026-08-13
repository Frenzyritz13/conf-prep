import { isScheduled, type ScheduledTalk, type Talk } from '../../lib/api/types';

export interface Conflict {
  a: ScheduledTalk;
  b: ScheduledTalk;
}

/**
 * Sweep line overlap detection.
 *
 * Sort by start, walk once, and hold only the talks still running at the current point.
 * O(n log n) versus the O(n^2) every-pair comparison. Mirrors the server's schedule
 * package so conflicts can be recomputed on device with no signal.
 *
 * Talks with no published time slot are dropped: they cannot clash with anything.
 */
export function findConflicts(talks: Talk[]): Conflict[] {
  const sorted = talks.filter(isScheduled).sort((x, y) => x.startsAt.localeCompare(y.startsAt));
  const conflicts: Conflict[] = [];
  const active: ScheduledTalk[] = [];

  for (const t of sorted) {
    // Retire anything that finished before this talk begins.
    for (let i = active.length - 1; i >= 0; i--) {
      const candidate = active[i];
      if (candidate && candidate.endsAt <= t.startsAt) active.splice(i, 1);
    }
    for (const other of active) conflicts.push({ a: other, b: t });
    active.push(t);
  }

  return conflicts;
}
