"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import GuideFigure from "./GuideFigure";
import { getExercise } from "@/lib/exercises";
import { getGuideArt } from "@/lib/guide";
import { blocks, dayAfter, repsLabel } from "@/lib/routine";
import { markDone, setKey, setSummary, useLog } from "@/lib/store";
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
    const last = setSummary(log?.sets[setKey(day.id, spec.slug)], ex.load === "assist" ? "kg assist" : "kg");

    return (
      <Link
        key={`${spec.slug}-${index}`}
        href={`/exercise/${spec.slug}?day=${day.id}&i=${index}`}
        className="flex items-center gap-3 p-2.5 active:bg-[var(--panel-2)]"
      >
        {art && (
          <div className="shrink-0 w-[58px] h-[58px] rounded-xl bg-[var(--panel-2)] overflow-hidden">
            {/* Mid-rep, held: a list of animating thumbnails is unreadable. */}
            <GuideFigure art={art} pos={1} debug alt="" />
          </div>
        )}
        <div className="min-w-0 flex-1">
          <div className="font-semibold text-[15px] leading-tight">{ex.name}</div>
          <div className="text-[13px] mt-0.5">
            <span className="font-semibold tabular-nums">
              {spec.sets} × {repsLabel(spec)}
            </span>
            <span className="mx-1.5 opacity-40">·</span>
            <span className="text-[var(--muted)]">{spec.target}</span>
          </div>
          {spec.note && (
            <div className="text-[12px] leading-snug text-[var(--muted)] mt-1">{spec.note}</div>
          )}
          {last && (
            <div className="text-[12px] font-semibold text-[var(--accent)] mt-1 tabular-nums">
              Last: {last}
            </div>
          )}
        </div>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="shrink-0 text-[var(--muted)]">
          <path d="m9 6 6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </Link>
    );
  };

  return (
    <div>
      <ol className="space-y-2">
        {blocks(day).map((block) => {
          const paired = block.length > 1;
          return (
            <li
              key={block[0].index}
              className={`rounded-2xl border bg-[var(--panel)] overflow-hidden ${
                paired ? "border-[var(--accent)]" : "border-[var(--line)]"
              }`}
            >
              {paired && (
                <div className="px-3 pt-2.5 pb-1">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--accent)]">
                    Back to back
                  </div>
                  <div className="text-[12px] text-[var(--muted)] mt-0.5">
                    One set of each with no rest between. Then rest {block[0].spec.rest}. Repeat{" "}
                    {block[0].spec.sets} times.
                  </div>
                </div>
              )}
              <div className={paired ? "divide-y divide-[var(--line)]" : ""}>
                {block.map(({ spec, index }) => row(spec, index))}
              </div>
            </li>
          );
        })}
      </ol>

      <button
        onClick={() => {
          markDone(day.id, next.id);
          router.push("/");
        }}
        className="mt-5 w-full h-14 rounded-2xl bg-[var(--accent)] text-black text-[16px] font-bold active:opacity-90"
      >
        Done — next time is {next.name}
      </button>
      <p className="text-[12px] text-center text-[var(--muted)] mt-2">
        Tap this when you finish. It moves the queue forward.
      </p>
    </div>
  );
}
