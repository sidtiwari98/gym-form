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

/* ── Backup ──────────────────────────────────────────────────────────── */

const BACKUP_KEY = "gymform:backup-at";

/** When the data was last copied out, as an ISO timestamp, or null. */
export const useLastBackup = () => useStored<string | null>(BACKUP_KEY, null);

/** Everything the app remembers, as text that can be kept somewhere else. */
export function exportData(): string {
  return JSON.stringify({
    app: "gym-form",
    version: 1,
    savedAt: new Date().toISOString(),
    progress: read<Progress>(PROGRESS_KEY, NO_PROGRESS),
    log: read<Log>(LOG_KEY, NO_LOG),
  });
}

export function markBackedUp() {
  write<string>(BACKUP_KEY, new Date().toISOString());
}

const isRecord = (v: unknown): v is Record<string, unknown> =>
  typeof v === "object" && v !== null && !Array.isArray(v);
const text = (v: unknown): string => (typeof v === "string" ? v : "");

/**
 * Replace what's on this phone with a backup made by `exportData`.
 *
 * The text has been through a notes app and a clipboard, so nothing in it is
 * trusted: every field is rebuilt from scratch and anything of the wrong shape
 * is dropped. Returns what was restored, or a message saying why it wasn't.
 */
export function importData(
  raw: string,
  knownDay: (id: string) => boolean,
): { ok: true; weights: number; settings: number } | { ok: false; error: string } {
  let data: unknown;
  try {
    data = JSON.parse(raw.trim());
  } catch {
    return { ok: false, error: "This is not a complete backup. Copy the whole text and paste it again." };
  }
  if (!isRecord(data) || data.app !== "gym-form" || !isRecord(data.log)) {
    return { ok: false, error: "This text is not a Gym Form backup." };
  }

  const sets: Log["sets"] = {};
  if (isRecord(data.log.sets)) {
    for (const [key, v] of Object.entries(data.log.sets)) {
      if (isRecord(v) && text(v.weight)) sets[key] = { weight: text(v.weight), at: text(v.at) };
    }
  }
  const gear: Log["gear"] = {};
  if (isRecord(data.log.gear)) {
    for (const [key, v] of Object.entries(data.log.gear)) {
      if (isRecord(v) && (text(v.setting) || text(v.note))) {
        gear[key] = { setting: text(v.setting), note: text(v.note) };
      }
    }
  }

  const p = isRecord(data.progress) ? data.progress : {};
  const last = isRecord(p.last) && knownDay(text(p.last.id)) && text(p.last.at)
    ? { id: text(p.last.id), at: text(p.last.at) }
    : undefined;
  const progress: Progress = {
    next: knownDay(text(p.next)) ? text(p.next) : NO_PROGRESS.next,
    last,
    history: Array.isArray(p.history) ? p.history.filter((h): h is string => typeof h === "string").slice(-40) : [],
  };

  write<Log>(LOG_KEY, { sets, gear });
  write<Progress>(PROGRESS_KEY, progress);
  return { ok: true, weights: Object.keys(sets).length, settings: Object.keys(gear).length };
}
