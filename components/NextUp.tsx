"use client";

import Link from "next/link";
import { ChevronRight } from "./Icons";
import { DAYS, getDay, tone } from "@/lib/routine";
import { daysSince, doneThisWeek, useProgress } from "@/lib/store";

function ago(days: number): string {
  if (days === 0) return "today";
  if (days === 1) return "yesterday";
  return `${days} days ago`;
}

/** The home screen: what to do today, then the whole queue. */
export default function NextUp() {
  const progress = useProgress();
  const next = progress ? getDay(progress.next) ?? DAYS[0] : undefined;
  const last = progress?.last;
  const lastDay = last ? getDay(last.id) : undefined;
  const gap = last ? daysSince(last.at) : 0;
  const week = progress ? doneThisWeek(progress) : 0;

  return (
    <div>
      <Link href={next ? `/day/${next.id}` : "#"} className="card-tone block p-5" style={tone(next)}>
        <div className="label" style={{ color: "var(--tone)" }}>
          Next session
        </div>
        <div className="text-[44px] font-extrabold tracking-tight leading-none mt-2 min-h-[44px]">
          {next?.name ?? ""}
        </div>
        <div className="text-[15px] text-[var(--muted)] mt-2 min-h-[22px]">
          {next ? `${next.subtitle} · ${next.work.length} exercises · about ${next.minutes} min` : ""}
        </div>

        {/* Where you are in the round of four. */}
        <div className="flex gap-1.5 mt-5">
          {DAYS.map((d) => (
            <div key={d.id} className="flex-1">
              <div
                className="h-1.5 rounded-full"
                style={{
                  background:
                    next?.id === d.id ? `var(--${d.kind})` : "color-mix(in srgb, var(--muted) 28%, transparent)",
                }}
              />
              <div
                className={`text-[11px] mt-1.5 text-center ${
                  next?.id === d.id ? "font-bold" : "text-[var(--muted)]"
                }`}
              >
                {d.name}
              </div>
            </div>
          ))}
        </div>

        <div className="btn-tone mt-5">Start</div>
      </Link>

      <div className="grid grid-cols-2 gap-2.5 mt-2.5">
        <div className="card p-4">
          <div className="label">This week</div>
          <div className="mt-1.5">
            <span className="text-[26px] font-extrabold tabular-nums leading-none">{week}</span>
            <span className="text-[14px] text-[var(--muted)]"> of 4 sessions</span>
          </div>
        </div>
        <div className="card p-4">
          <div className="label">Last trained</div>
          <div className="mt-1.5 text-[15px] font-semibold leading-tight min-h-[26px] flex items-end">
            {lastDay && last ? `${lastDay.name}, ${ago(gap)}` : "Not yet"}
          </div>
        </div>
      </div>

      {last && gap >= 7 && (
        <div
          className="mt-2.5 rounded-[22px] p-4"
          style={{ background: "color-mix(in srgb, var(--upper) 16%, var(--panel))" }}
        >
          <div className="text-[15px] font-bold">Back after a break</div>
          <p className="text-[14px] leading-relaxed mt-1">
            It has been {gap} days. Use about 10% less weight today. Go back to your normal weights
            next session.
          </p>
        </div>
      )}

      <h2 className="label mt-9 mb-3 px-1">All sessions, in order</h2>
      <div className="card overflow-hidden divide-y divide-[var(--line)]">
        {DAYS.map((d, i) => {
          const isNext = next?.id === d.id;
          return (
            <Link
              key={d.id}
              href={`/day/${d.id}`}
              style={tone(d)}
              className="flex items-center gap-3.5 p-4 active:bg-[var(--panel-2)]"
            >
              <div
                className="shrink-0 w-11 h-11 rounded-2xl grid place-items-center text-[16px] font-extrabold"
                style={{
                  background: "color-mix(in srgb, var(--tone) 18%, transparent)",
                  color: "var(--tone)",
                }}
              >
                {i + 1}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-[17px] font-bold">{d.name}</span>
                  {isNext && (
                    <span
                      className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full"
                      style={{ background: "var(--tone)", color: "var(--on-tone)" }}
                    >
                      Next
                    </span>
                  )}
                </div>
                <div className="text-[13px] text-[var(--muted)] truncate mt-0.5">{d.focus}</div>
              </div>
              <ChevronRight className="text-[var(--muted)]" />
            </Link>
          );
        })}
      </div>
    </div>
  );
}
