"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import GuideFigure from "./GuideFigure";
import { ChevronRight } from "./Icons";
import { getExercise } from "@/lib/exercises";
import { getGuideArt } from "@/lib/guide";
import { blocks, dayAfter, repsLabel } from "@/lib/routine";
import { markDone, setKey, useLog } from "@/lib/store";
import type { Day, SetSpec } from "@/lib/types";

/** The exercises of one session, in order, and the button that finishes it. */
export default function SessionWork({ day }: { day: Day }) {
  const router = useRouter();
  const log = useLog();
  const next = dayAfter(day.id);

  const row = (spec: SetSpec, index: number) => {
    const ex = getExercise(spec.slug);
    if (!ex) return null;
    const art = getGuideArt(spec.slug);
    const weight = log?.sets[setKey(day.id, spec.slug)]?.weight.trim();
    const setting = log?.gear[spec.slug]?.setting.trim();
    const mine = [
      weight && `${weight} kg${ex.load === "assist" ? " assist" : ""}`,
      setting && `Set to ${setting}`,
    ].filter(Boolean);

    return (
      <Link
        key={`${spec.slug}-${index}`}
        href={`/exercise/${spec.slug}?day=${day.id}&i=${index}`}
        className="flex items-center gap-3.5 p-3 active:bg-[var(--panel-2)]"
      >
        {art && (
          <div className="stage shrink-0 w-[68px] h-[68px] rounded-2xl overflow-hidden">
            {/* Mid-rep, held: a list of animating thumbnails is unreadable. */}
            <GuideFigure art={art} pos={1} debug alt="" />
          </div>
        )}
        <div className="min-w-0 flex-1">
          <div className="text-[16px] font-bold leading-tight">{ex.name}</div>
          <div className="text-[14px] mt-1">
            <span className="font-bold tabular-nums">
              {spec.sets} × {repsLabel(spec)}
            </span>
            <span className="mx-1.5 opacity-40">·</span>
            <span className="text-[var(--muted)]">{spec.target}</span>
          </div>
          {spec.note && (
            <div className="text-[13px] leading-snug text-[var(--muted)] mt-1">{spec.note}</div>
          )}
          {mine.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-2">
              {mine.map((m) => (
                <span
                  key={m as string}
                  className="text-[12px] font-bold px-2 py-0.5 rounded-lg tabular-nums"
                  style={{
                    background: "color-mix(in srgb, var(--tone) 16%, transparent)",
                    color: "var(--tone)",
                  }}
                >
                  {m}
                </span>
              ))}
            </div>
          )}
        </div>
        <ChevronRight className="text-[var(--muted)]" />
      </Link>
    );
  };

  return (
    <div>
      <ol className="space-y-2.5">
        {blocks(day).map((block) => {
          const paired = block.length > 1;
          return (
            <li
              key={block[0].index}
              className="card overflow-hidden"
              style={
                paired
                  ? { background: "color-mix(in srgb, var(--tone) 10%, var(--panel))" }
                  : undefined
              }
            >
              {paired && (
                <div className="px-4 pt-3.5 pb-1">
                  <div className="label" style={{ color: "var(--tone)" }}>
                    Back to back
                  </div>
                  <div className="text-[13px] leading-snug text-[var(--muted)] mt-1">
                    One set of each with no rest between. Then rest {block[0].spec.rest}. Do{" "}
                    {block[0].spec.sets} rounds.
                  </div>
                </div>
              )}
              {block.map(({ spec, index }) => row(spec, index))}
            </li>
          );
        })}
      </ol>

      <button
        onClick={() => {
          markDone(day.id, next.id);
          router.push("/");
        }}
        className="btn-tone mt-6"
      >
        Done — next time is {next.name}
      </button>
      <p className="text-[13px] text-center text-[var(--muted)] mt-2.5">
        Tap this when you finish. It moves the queue forward.
      </p>
    </div>
  );
}
