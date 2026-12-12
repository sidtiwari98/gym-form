"use client";

import { getExercise } from "@/lib/exercises";
import { getDay, repsLabel } from "@/lib/routine";
import { saveGear, saveWeight, setKey, useLog } from "@/lib/store";
import type { Exercise, SetSpec } from "@/lib/types";

const CAPTION = "block text-[13px] font-semibold text-[var(--muted)] mb-1.5";

/**
 * When to move up, for this exercise. The rule is the same everywhere — stay
 * until every set reaches the top of the range — and only the wording of
 * "a step up" changes with the kind of exercise.
 */
function rule(ex: Exercise, spec: SetSpec): string {
  const top = spec.reps[1];
  const what = spec.unit === "sec" ? `${top} seconds` : `${top} reps`;
  if (ex.load === "none") return `When all ${spec.sets} sets of ${top} feel easy, hold each rep longer.`;
  if (ex.load === "assist") return `When all ${spec.sets} sets reach ${what}, use one step less assist.`;
  if (spec.unit === "sec") return `When all ${spec.sets} walks reach ${what}, pick up heavier dumbbells.`;
  return `Same weight for all ${spec.sets} sets. When every set reaches ${what}, go up one step.`;
}

/**
 * Today's target for one exercise, and the phone's memory of it: the weight
 * you use, how the machine is set, and a free note.
 */
export default function LogCard({ slug, dayId, index }: { slug: string; dayId?: string; index?: number }) {
  const log = useLog();
  const ex = getExercise(slug);
  if (!ex) return null;

  const day = dayId ? getDay(dayId) : undefined;
  const found = day && index !== undefined ? day.work[index] : undefined;
  const spec = found?.slug === slug ? found : undefined;
  const partner =
    spec?.pair && day ? day.work.find((w) => w.pair === spec.pair && w.slug !== slug) : undefined;
  const partnerName = partner ? getExercise(partner.slug)?.name : undefined;

  const ready = log !== undefined;
  const weight = spec && day ? (log?.sets[setKey(day.id, slug)]?.weight ?? "") : "";
  const gear = log?.gear[slug] ?? { setting: "", note: "" };
  const hasWeight = !!spec && ex.load !== "none";

  return (
    <section className="card-tone p-5">
      {spec && day && (
        <>
          <div className="label" style={{ color: "var(--tone)" }}>
            Today · {day.name}
          </div>
          <div className="text-[34px] font-extrabold tracking-tight tabular-nums leading-none mt-2">
            {spec.sets} × {repsLabel(spec)}
            {!spec.unit && <span className="text-[18px] font-bold text-[var(--muted)]"> reps</span>}
          </div>
          <div className="text-[14px] text-[var(--muted)] mt-2">
            {spec.target} · Rest {spec.rest}
          </div>
          {spec.note && <p className="text-[15px] leading-relaxed mt-3">{spec.note}</p>}
          {partnerName && (
            <p className="text-[14px] leading-relaxed mt-3 font-semibold" style={{ color: "var(--tone)" }}>
              Back to back with {partnerName}. One set of each with no rest between, then rest{" "}
              {spec.rest}.
            </p>
          )}
        </>
      )}

      <div className={spec ? "mt-5 space-y-3.5" : "space-y-3.5"}>
        {(hasWeight || ex.setting) && (
          <div className="flex gap-2.5">
            {hasWeight && day && (
              <label className="flex-1 min-w-0">
                <span className={CAPTION}>{ex.load === "assist" ? "Assist (kg)" : "Weight (kg)"}</span>
                <input
                  className="field tabular-nums"
                  inputMode="decimal"
                  placeholder="0"
                  disabled={!ready}
                  value={weight}
                  onChange={(e) => saveWeight(day.id, slug, e.target.value)}
                />
              </label>
            )}
            {ex.setting && (
              <label className="flex-[1.4] min-w-0">
                <span className={CAPTION}>Machine set to</span>
                <input
                  className="field"
                  placeholder="e.g. 5"
                  disabled={!ready}
                  value={gear.setting}
                  onChange={(e) => saveGear(slug, { ...gear, setting: e.target.value })}
                />
              </label>
            )}
          </div>
        )}

        {ex.setting && (
          <p className="text-[13px] leading-snug text-[var(--muted)] -mt-1.5">
            Worth noting here: {ex.setting.toLowerCase()}.
          </p>
        )}

        <label className="block">
          <span className={CAPTION}>Note</span>
          <input
            className="field font-normal"
            placeholder="Anything to remember next time"
            disabled={!ready}
            value={gear.note}
            onChange={(e) => saveGear(slug, { ...gear, note: e.target.value })}
          />
        </label>

        {spec && <p className="text-[14px] leading-relaxed">{rule(ex, spec)}</p>}
      </div>
    </section>
  );
}
