"use client";

import Link from "next/link";
import { DAYS, getDay } from "@/lib/routine";
import { daysSince, useProgress } from "@/lib/store";

function ago(days: number): string {
  if (days === 0) return "today";
  if (days === 1) return "yesterday";
  return `${days} days ago`;
}

/** The home screen: what to do today, then the whole queue. */
export default function NextUp() {
  const progress = useProgress();
  const next = progress ? getDay(progress.next) ?? DAYS[0] : null;
  const last = progress?.last;
  const lastDay = last ? getDay(last.id) : undefined;
  const gap = last ? daysSince(last.at) : 0;

  return (
    <div>
      <Link
        href={next ? `/day/${next.id}` : "#"}
        className="block rounded-3xl bg-[var(--accent)] text-black p-5 active:opacity-90"
      >
        <div className="text-[12px] font-bold uppercase tracking-wider opacity-70">Next session</div>
        <div className="text-[34px] font-bold tracking-tight leading-tight mt-1 min-h-[42px]">
          {next?.name ?? ""}
        </div>
        <div className="text-[14px] font-medium opacity-80 min-h-[21px]">
          {next ? `${next.subtitle} · ${next.work.length} exercises · about ${next.minutes} min` : ""}
        </div>
        <div className="mt-4 h-12 rounded-2xl bg-black text-[var(--accent)] grid place-items-center text-[16px] font-bold">
          Start
        </div>
      </Link>

      {last && lastDay && (
        <p className="text-[13px] text-[var(--muted)] mt-3 px-1">
          Last trained: {lastDay.name}, {ago(gap)}.
        </p>
      )}

      {last && gap >= 7 && (
        <div className="mt-3 rounded-2xl border border-[var(--accent)] bg-[var(--accent-dim)] p-3.5">
          <div className="text-[14px] font-semibold">Back after a break</div>
          <p className="text-[13px] leading-relaxed mt-0.5">
            It has been {gap} days. Use about 10% less weight today. Go back to your normal weights
            next session.
          </p>
        </div>
      )}

      <h2 className="text-[13px] font-bold uppercase tracking-wider text-[var(--muted)] mt-8 mb-2.5">
        All sessions, in order
      </h2>
      <div className="space-y-2">
        {DAYS.map((d, i) => {
          const isNext = next?.id === d.id;
          return (
            <Link
              key={d.id}
              href={`/day/${d.id}`}
              className={`flex items-center gap-3 rounded-2xl border bg-[var(--panel)] p-3.5 active:bg-[var(--panel-2)] ${
                isNext ? "border-[var(--accent)]" : "border-[var(--line)]"
              }`}
            >
              <div
                className={`shrink-0 w-10 h-10 rounded-xl grid place-items-center text-[15px] font-bold ${
                  isNext ? "bg-[var(--accent)] text-black" : "bg-[var(--panel-2)] text-[var(--muted)]"
                }`}
              >
                {i + 1}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-semibold">{d.name}</span>
                  {isNext && (
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--accent)]">
                      Next
                    </span>
                  )}
                </div>
                <div className="text-[13px] text-[var(--muted)] truncate">{d.focus}</div>
              </div>
              <Chevron />
            </Link>
          );
        })}
      </div>
    </div>
  );
}

function Chevron() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="shrink-0 text-[var(--muted)]">
      <path d="m9 6 6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
