"use client";

import { useSyncExternalStore } from "react";

/**
 * Everything the app remembers lives in this phone's localStorage: where you
 * are in the queue, and the log for each exercise. There is no account and no
 * server, so clearing the browser's site data clears it.
 */

const EVENT = "gymform:change";

/** Parsed values by key, so a snapshot keeps its identity until the stored text changes. */
const cache = new Map<string, { raw: string | null; value: unknown }>();

function read<T>(key: string, fallback: T): T {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(key);
  } catch {
    // Storage can be blocked outright; the app still works, it just forgets.
  }
  const hit = cache.get(key);
  if (hit && hit.raw === raw) return hit.value as T;

  let value = fallback;
  if (raw !== null) {
    try {
      value = JSON.parse(raw) as T;
    } catch {
      value = fallback;
    }
  }
  cache.set(key, { raw, value });
  return value;
}

function write<T>(key: string, value: T) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    return;
  }
  window.dispatchEvent(new Event(EVENT));
}

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

/**
 * A stored value, or `undefined` until the page has hydrated. The server can't
 * see the phone's storage, so it renders nothing rather than guess and flash.
 */
function useStored<T>(key: string, fallback: T): T | undefined {
  return useSyncExternalStore(
    subscribe,
    () => read(key, fallback),
    () => undefined,
  );
}

/* ── Queue ───────────────────────────────────────────────────────────── */

export type Progress = {
  /** Session to do on the next visit. */
  next: string;
  /** The last session marked done, and when. */
  last?: { id: string; at: string };
  /** When each recent session was finished, newest last. */
  history?: string[];
};

const PROGRESS_KEY = "gymform:progress";
const NO_PROGRESS: Progress = { next: "upper-1" };

export const useProgress = () => useStored<Progress>(PROGRESS_KEY, NO_PROGRESS);

export function markDone(id: string, next: string) {
  const at = new Date().toISOString();
  const history = [...(read<Progress>(PROGRESS_KEY, NO_PROGRESS).history ?? []), at].slice(-40);
  write<Progress>(PROGRESS_KEY, { next, last: { id, at }, history });
}

/** Sessions finished since Monday morning. */
export function doneThisWeek(p: Progress): number {
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  start.setDate(start.getDate() - ((start.getDay() + 6) % 7));
  return (p.history ?? []).filter((at) => new Date(at) >= start).length;
}

/* ── Log ─────────────────────────────────────────────────────────────── */

/** The weight used, per exercise per session — the two row days use different weights. */
export type SetLog = { weight: string; at: string };

/** What stays true about an exercise whichever session it's in. */
export type GearLog = { setting: string; note: string };

export type Log = {
  sets: Record<string, SetLog>;
  gear: Record<string, GearLog>;
};

const LOG_KEY = "gymform:log";
const NO_LOG: Log = { sets: {}, gear: {} };

export const useLog = () => useStored<Log>(LOG_KEY, NO_LOG);

export const setKey = (dayId: string, slug: string) => `${dayId}:${slug}`;

export function saveWeight(dayId: string, slug: string, weight: string) {
  const log = read<Log>(LOG_KEY, NO_LOG);
  write<Log>(LOG_KEY, {
    ...log,
    sets: { ...log.sets, [setKey(dayId, slug)]: { weight, at: new Date().toISOString() } },
  });
}

export function saveGear(slug: string, gear: GearLog) {
  const log = read<Log>(LOG_KEY, NO_LOG);
  write<Log>(LOG_KEY, { ...log, gear: { ...log.gear, [slug]: gear } });
}

/** Whole days between an ISO timestamp and now. */
export function daysSince(iso: string): number {
  const then = new Date(iso);
  const now = new Date();
  const a = Date.UTC(then.getFullYear(), then.getMonth(), then.getDate());
  const b = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.max(0, Math.round((b - a) / 86_400_000));
}
