import type { CSSProperties } from "react";
import type { Day, SetSpec } from "./types";

/**
 * Four sessions, run as a queue: Upper 1 → Lower 1 → Upper 2 → Lower 2.
 *
 * There are no weekdays. Each visit is the next session in the list, so a
 * missed day or a week off just pauses the queue. Both upper days cover chest,
 * back and shoulders in full, so no muscle depends on one particular day.
 */

const HEAVY = "2 min";
const LIGHT = "60 sec";

export const DAYS: Day[] = [
  {
    id: "upper-1",
    kind: "upper",
    name: "Upper 1",
    subtitle: "Heavier",
    focus: "Chest · Back · Shoulders · Arms",
    blurb: "The heavier upper day. Fewer reps, more weight, longer rests on the first four lifts.",
    minutes: 45,
    work: [
      { slug: "flat-db-press", sets: 3, reps: [6, 10], rest: HEAVY, target: "Chest" },
      { slug: "seated-row-machine", sets: 3, reps: [8, 10], rest: HEAVY, target: "Lats and middle back", note: "Narrow grip, palms facing each other. Elbows close to your sides." },
      { slug: "machine-shoulder-press", sets: 3, reps: [8, 10], rest: HEAVY, target: "Front and side shoulder", note: "Neutral grip (palms facing each other) if the machine has it." },
      { slug: "assisted-pull-up", sets: 3, reps: [8, 10], rest: HEAVY, target: "Lats" },
      { slug: "db-lateral-raise", sets: 3, reps: [12, 15], rest: LIGHT, target: "Side shoulder", pair: "a" },
      { slug: "cable-face-pull", sets: 3, reps: [12, 15], rest: LIGHT, target: "Rear shoulder and upper back", pair: "a" },
      { slug: "ez-bar-curl", sets: 3, reps: [10, 12], rest: LIGHT, target: "Biceps", pair: "b" },
      { slug: "cable-pushdown-rope", sets: 3, reps: [10, 12], rest: LIGHT, target: "Triceps", pair: "b" },
    ],
  },
  {
    id: "lower-1",
    kind: "lower",
    name: "Lower 1",
    subtitle: "Squat day",
    focus: "Quads · Glutes · Hamstrings · Calves · Lower back",
    blurb: "Squat first while you are fresh. The arm pair at the end is the third arm session of the week.",
    minutes: 45,
    work: [
      { slug: "smith-squat", sets: 3, reps: [6, 10], rest: HEAVY, target: "Quads and glutes" },
      { slug: "leg-press", sets: 3, reps: [8, 10], rest: HEAVY, target: "Quads and glutes", note: "Feet in the middle of the plate." },
      { slug: "leg-curl", sets: 3, reps: [10, 12], rest: LIGHT, target: "Hamstrings" },
      { slug: "standing-calf-raise", sets: 3, reps: [10, 12], rest: LIGHT, target: "Calves" },
      { slug: "bird-dog", sets: 3, reps: [8, 8], unit: "per side", rest: LIGHT, target: "Lower back and core", note: "Hold each rep for 5 seconds." },
      { slug: "db-curl", sets: 3, reps: [10, 12], rest: LIGHT, target: "Biceps", pair: "a" },
      { slug: "lying-ez-bar-triceps-extension", sets: 3, reps: [10, 12], rest: LIGHT, target: "Triceps", pair: "a" },
    ],
  },
  {
    id: "upper-2",
    kind: "upper",
    name: "Upper 2",
    subtitle: "Lighter, more reps",
    focus: "Chest · Back · Shoulders · Arms",
    blurb: "Same muscles as Upper 1 from different angles, with lighter weights and more reps. This is the longest session.",
    minutes: 50,
    work: [
      { slug: "incline-chest-press", sets: 3, reps: [10, 12], rest: HEAVY, target: "Upper chest" },
      { slug: "lat-pulldown-wide", sets: 3, reps: [10, 12], rest: HEAVY, target: "Lats" },
      { slug: "chest-press", sets: 3, reps: [10, 12], rest: HEAVY, target: "Chest", note: "The flat machine, not the incline one." },
      { slug: "seated-row-machine", sets: 3, reps: [10, 12], rest: HEAVY, target: "Middle back and rear shoulder", note: "Wide grip, palms facing down. Let your elbows flare out." },
      { slug: "pec-deck-fly", sets: 3, reps: [12, 15], rest: LIGHT, target: "Chest", pair: "a" },
      { slug: "rear-delt-fly", sets: 3, reps: [12, 15], rest: LIGHT, target: "Rear shoulder", note: "Same machine as the fly. Turn around to face the pad.", pair: "a" },
      { slug: "db-lateral-raise", sets: 3, reps: [12, 15], rest: LIGHT, target: "Side shoulder" },
      { slug: "hammer-curl", sets: 3, reps: [10, 12], rest: LIGHT, target: "Biceps and forearms", pair: "b" },
      { slug: "cable-pushdown-bar", sets: 3, reps: [10, 12], rest: LIGHT, target: "Triceps", pair: "b" },
    ],
  },
  {
    id: "lower-2",
    kind: "lower",
    name: "Lower 2",
    subtitle: "Machines, more reps",
    focus: "Quads · Glutes · Hamstrings · Hips · Calves · Lower back",
    blurb: "No squat. Machine work at higher reps, plus the hip work Lower 1 doesn't cover.",
    minutes: 45,
    work: [
      { slug: "leg-extension", sets: 3, reps: [12, 15], rest: LIGHT, target: "Quads" },
      { slug: "leg-press", sets: 3, reps: [12, 15], rest: HEAVY, target: "Glutes and hamstrings", note: "Feet high and wide on the plate. This stands in for a deadlift." },
      { slug: "leg-curl", sets: 3, reps: [12, 15], rest: LIGHT, target: "Hamstrings" },
      { slug: "hip-abduction", sets: 3, reps: [15, 15], rest: LIGHT, target: "Outer hip" },
      { slug: "hip-adduction", sets: 3, reps: [15, 15], rest: LIGHT, target: "Inner thigh" },
      { slug: "standing-calf-raise", sets: 3, reps: [12, 15], rest: LIGHT, target: "Calves" },
      { slug: "farmers-carry", sets: 3, reps: [30, 40], unit: "sec", rest: LIGHT, target: "Lower back, core and grip" },
    ],
  },
];

/** The order the sessions run in. */
export const QUEUE = DAYS.map((d) => d.id);

export function getDay(id: string): Day | undefined {
  return DAYS.find((d) => d.id === id);
}

/** The session that follows `id`, wrapping back to the start. */
export function dayAfter(id: string): Day {
  const i = QUEUE.indexOf(id);
  return DAYS[(i + 1) % DAYS.length];
}

/** "6–10", "15", "8 per side", "30–40 sec". */
export function repsLabel(w: SetSpec): string {
  const [lo, hi] = w.reps;
  const range = lo === hi ? `${lo}` : `${lo}–${hi}`;
  return w.unit && w.unit !== "reps" ? `${range} ${w.unit}` : range;
}

/** Rows of a session, with each back-to-back pair gathered into one block. */
export function blocks(day: Day): { index: number; spec: SetSpec }[][] {
  const out: { index: number; spec: SetSpec }[][] = [];
  day.work.forEach((spec, index) => {
    const prev = out[out.length - 1];
    if (spec.pair && prev && prev[0].spec.pair === spec.pair) prev.push({ index, spec });
    else out.push([{ index, spec }]);
  });
  return out;
}

/**
 * Sets `--tone` for everything inside: amber on upper days, teal on lower.
 * Components colour themselves with `var(--tone)` and never ask which day it is.
 */
export function tone(day: Day | undefined): CSSProperties {
  return day ? ({ "--tone": `var(--${day.kind})` } as CSSProperties) : {};
}
