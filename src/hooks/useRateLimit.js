import { useRef, useCallback } from 'react';

const STORAGE_KEY = 'tt_form_submissions';
const MAX_SUBMISSIONS = 3;
const WINDOW_MS = 60 * 60 * 1000; // 1 hour

/**
 * useRateLimit
 * Tracks form submissions in sessionStorage.
 * Allows MAX_SUBMISSIONS within WINDOW_MS (1 hour).
 *
 * @returns {{ canSubmit: Function, recordSubmission: Function }}
 */
export function useRateLimit() {
  const getLog = useCallback(() => {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }, []);

  const canSubmit = useCallback(() => {
    const now = Date.now();
    const log = getLog().filter(ts => now - ts < WINDOW_MS);
    return log.length < MAX_SUBMISSIONS;
  }, [getLog]);

  const recordSubmission = useCallback(() => {
    const now = Date.now();
    const log = getLog().filter(ts => now - ts < WINDOW_MS);
    log.push(now);
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(log));
    } catch {
      // sessionStorage unavailable — fail silently
    }
  }, [getLog]);

  const getRemainingTime = useCallback(() => {
    const now = Date.now();
    const log = getLog().filter(ts => now - ts < WINDOW_MS);
    if (log.length < MAX_SUBMISSIONS) return null;
    const oldest = Math.min(...log);
    const resetsAt = oldest + WINDOW_MS;
    const mins = Math.ceil((resetsAt - now) / 60000);
    return mins;
  }, [getLog]);

  return { canSubmit, recordSubmission, getRemainingTime };
}
