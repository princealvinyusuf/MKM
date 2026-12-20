import { describe, it, expect } from 'vitest';
import * as T from './timer';

describe('timer logic', () => {
  it('starts with default 4h interval and computes remaining accurately', () => {
    const t0 = 1_700_000_000_000;
    const s = T.start(T.initialReminderState, t0);
    expect(s.status).toBe('running');
    expect(s.dueAt).toBe(t0 + 4 * T.HOUR);
    expect(T.getRemainingMs(s, t0 + T.HOUR)).toBe(3 * T.HOUR);
    expect(T.isDue(s, t0 + 3 * T.HOUR)).toBe(false);
    expect(T.isDue(s, t0 + 4 * T.HOUR)).toBe(true);
  });

  it('pauses and resumes without losing remaining time', () => {
    const t0 = 1_700_000_000_000;
    const running = T.start(T.initialReminderState, t0);
    const paused = T.pause(running, t0 + 1 * T.HOUR);
    expect(paused.status).toBe('paused');
    expect(paused.remainingMs).toBe(3 * T.HOUR);

    // 30 menit berlalu saat dijeda -> sisa tetap 3 jam
    expect(T.getRemainingMs(paused, t0 + 1.5 * T.HOUR)).toBe(3 * T.HOUR);

    const resumed = T.resume(paused, t0 + 1.5 * T.HOUR);
    expect(resumed.status).toBe('running');
    expect(resumed.dueAt).toBe(t0 + 4.5 * T.HOUR);
  });

  it('resets cycle on markChanged and returns to idle on stop', () => {
    const t0 = 1_700_000_000_000;
    const running = T.start(T.initialReminderState, t0);
    const reset = T.markChanged(running, t0 + 2 * T.HOUR);
    expect(reset.dueAt).toBe(t0 + 6 * T.HOUR);

    const stopped = T.stop(reset);
    expect(stopped.status).toBe('idle');
    expect(stopped.dueAt).toBeNull();
  });

  it('only allows changing interval while idle', () => {
    const changedIdle = T.changeInterval(T.initialReminderState, 3 * T.HOUR);
    expect(changedIdle.intervalMs).toBe(3 * T.HOUR);

    const running = T.start(changedIdle, 1000);
    const ignored = T.changeInterval(running, 2 * T.HOUR);
    expect(ignored.intervalMs).toBe(3 * T.HOUR);
  });

  it('safely handles malformed persisted state', () => {
    expect(T.parseReminderState(null)).toEqual(T.initialReminderState);
    expect(T.parseReminderState({ status: 'running', dueAt: null }).status).toBe('idle');
    expect(T.parseReminderState({ status: 'paused', remainingMs: 'bad' }).status).toBe('idle');
  });

  it('formats durations cleanly', () => {
    expect(T.formatDuration(4 * T.HOUR)).toBe('04:00:00');
    expect(T.formatDuration(90 * T.MINUTE)).toBe('01:30:00');
    expect(T.formatDurationSpoken(2 * T.HOUR + 15 * T.MINUTE)).toBe('2 jam 15 menit');
  });
});
