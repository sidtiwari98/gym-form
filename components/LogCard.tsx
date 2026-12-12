"use client";

import { getExercise } from "@/lib/exercises";
import { getDay, repsLabel } from "@/lib/routine";
import { saveGear, saveSets, setKey, useLog } from "@/lib/store";
import type { Exercise, SetSpec } from "@/lib/types";

const FIELD =
  "w-full h-12 rounded-xl bg-[var(--panel-2)] border border-[var(--line)] px-3 text-[16px] font-semibold tabular-nums outline-none focus:border-[var(--accent)] placeholder:font-normal placeholder:text-[var(--muted)] placeholder:opacity-60";
const LABEL = "block text-[12px] font-semibold text-[var(--muted)] mb-1";

function when(iso: string): string {
  return new Date(iso).toLocaleDateString(undefined, { day: "numeric", month: "short" });
}

/**
 * What to change next time, read off the numbers just typed.
 *
 * The rule is the same everywhere: stay at a weight until every set reaches
 * the top of the range, then take the smallest step up. Only the wording of
 * "a step up" changes with the kind of exercise.
 */
function advice(ex: Exercise, spec: SetSpec, reps: string[]): { text: string; good: boolean } | null {
  const done = reps.slice(0, spec.sets).map((r) => parseInt(r, 10));
  if (done.every((n) => Number.isNaN(n))) return null;

  const [lo, hi] = spec.reps;
  const unit = spec.unit === "sec" ? "seconds" : "reps";
  const complete = done.length === spec.sets && done.every((n) => !Number.isNaN(n));

  if (complete && done.every((n) => n >= hi)) {
    const step =
      ex.load === "assist"
        ? "Use one step less assist next time."
        : ex.load === "none"
          ? "Next time, hold each rep a little longer."
          : spec.unit === "sec"
            ? "Pick up the next heavier dumbbells next time."
            : "Go up by the smallest weight step next time.";
    return { text: `Every set hit ${hi} ${unit}. ${step}`, good: true };
  }
  if (lo !== hi && done.some((n) => !Number.isNaN(n) && n < lo)) {
    const fix = ex.load === "assist" ? "Use one step more assist." : ex.load === "none" ? "Do fewer, cleaner reps." : "This is too heavy. Go down one step.";
    return { text: `A set fell below ${lo} ${unit}. ${fix}`, good: false };
  }
  return {
    text:
      lo === hi
        ? `Stay here until every set reaches ${hi} ${unit}.`
        : `Stay at this weight until every set reaches ${hi} ${unit}.`,
    good: false,
  };
}

/**
 * Today's target for one exercise, and the phone's memory of it: the weight and
 * reps from last time, how the machine was set, and a free note.
 */
export default function LogCard({ slug, dayId, index }: { slug: string; dayId?: string; index?: number }) {
  const log = useLog();
  const ex = getExercise(slug);
  if (!ex) return null;

  const day = dayId ? getDay(dayId) : undefined;
  const found = day && index !== undefined ? day.work[index] : undefined;
  const spec = found?.slug === slug ? found : undefined;
  const partner =
    spec?.pair && day
      ? day.work.find((w) => w.pair === spec.pair && w.slug !== slug)
      : undefined;
  const partnerName = partner ? getExercise(partner.slug)?.name : undefined;

  const ready = log !== undefined;
  const sets = spec && day ? log?.sets[setKey(day.id, slug)] : undefined;
  const gear = log?.gear[slug] ?? { setting: "", note: "" };
  const weight = sets?.weight ?? "";
  const reps = spec ? Array.from({ length: spec.sets }, (_, i) => sets?.reps[i] ?? "") : [];
  const tip = spec ? advice(ex, spec, reps) : null;
  const hasWeight = ex.load !== "none";
  const count = spec?.unit === "sec" ? "Sec" : "Reps";

  return (
    <section className="rounded-2xl border border-[var(--accent)] bg-[var(--panel)] p-3.5">
      {spec && day && (
        <>
          <div className="text-[12px] font-bold uppercase tracking-wider text-[var(--accent)]">
            Today · {day.name}
          </div>
          <div className="text-[26px] font-bold tracking-tight tabular-nums leading-tight mt-1">
            {spec.sets} sets × {repsLabel(spec)}
            {!spec.unit && " reps"}
          </div>
          <div className="text-[13px] text-[var(--muted)] mt-1">
            For: {spec.target} · Rest {spec.rest}
          </div>
          {spec.note && <p className="text-[14px] leading-relaxed mt-2">{spec.note}</p>}
          {partnerName && (
            <p className="text-[13px] leading-relaxed mt-2 text-[var(--accent)]">
              Back to back with {partnerName}: do one set of each with no rest between, then rest{" "}
              {spec.rest}.
            </p>
          )}

          <div className="mt-4 pt-3.5 border-t border-[var(--line)]">
            <div className="flex items-baseline justify-between mb-2">
              <span className="text-[13px] font-bold">Your numbers</span>
              {sets && <span className="text-[12px] text-[var(--muted)]">Saved {when(sets.at)}</span>}
            </div>
            <div className="flex gap-2">
              {hasWeight && (
                <label className="flex-[1.5] min-w-0">
                  <span className={LABEL}>{ex.load === "assist" ? "Assist kg" : "Weight kg"}</span>
                  <input
                    className={FIELD}
                    inputMode="decimal"
                    placeholder="0"
                    disabled={!ready}
                    value={weight}
                    onChange={(e) => saveSets(day.id, slug, e.target.value, reps)}
                  />
                </label>
              )}
              {reps.map((r, i) => (
                <label key={i} className="flex-1 min-w-0">
                  <span className={LABEL}>
                    {count} {i + 1}
                  </span>
                  <input
                    className={`${FIELD} text-center px-1`}
                    inputMode="numeric"
                    placeholder="–"
                    disabled={!ready}
                    value={r}
                    onChange={(e) => {
                      const nextReps = [...reps];
                      nextReps[i] = e.target.value;
                      saveSets(day.id, slug, weight, nextReps);
                    }}
                  />
                </label>
              ))}
            </div>
            <p
              className={`text-[13px] leading-relaxed mt-2.5 ${
                tip?.good ? "font-semibold text-[var(--good)]" : "text-[var(--muted)]"
              }`}
            >
              {tip?.text ??
                (hasWeight
                  ? "Type what you did. These stay here for next time, and the app tells you when to go up."
                  : "Type how many you did on each set. They stay here for next time.")}
            </p>
          </div>
        </>
      )}

      <div className={spec ? "mt-3.5 pt-3.5 border-t border-[var(--line)] space-y-3" : "space-y-3"}>
        {ex.setting && (
          <label className="block">
            <span className={LABEL}>My machine setting — {ex.setting.toLowerCase()}</span>
            <input
              className={`${FIELD} font-medium`}
              placeholder="e.g. seat on 4"
              disabled={!ready}
              value={gear.setting}
              onChange={(e) => saveGear(slug, { ...gear, setting: e.target.value })}
            />
          </label>
        )}
        <label className="block">
          <span className={LABEL}>My note</span>
          <textarea
            className={`${FIELD} h-auto py-2.5 font-normal leading-snug`}
            rows={2}
            placeholder="Anything to remember next time"
            disabled={!ready}
            value={gear.note}
            onChange={(e) => saveGear(slug, { ...gear, note: e.target.value })}
          />
        </label>
      </div>
    </section>
  );
}
