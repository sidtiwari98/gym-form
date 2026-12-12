import Link from "next/link";
import { getExercise } from "@/lib/exercises";
import { getDay } from "@/lib/routine";

/**
 * Previous / next within the session, so you can move between exercises
 * without going back to the list mid-set.
 */
export default function ExerciseNav({ dayId, index }: { dayId: string; index: number }) {
  const day = getDay(dayId);
  if (!day) return null;

  const at = (i: number) => {
    const w = day.work[i];
    const ex = w && getExercise(w.slug);
    return ex ? { href: `/exercise/${w.slug}?day=${dayId}&i=${i}`, name: ex.name } : null;
  };

  const prev = at(index - 1);
  const next = at(index + 1);

  return (
    <nav className="mt-6 grid grid-cols-2 gap-2">
      {prev ? (
        <Link
          href={prev.href}
          className="rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-3 active:bg-[var(--panel-2)]"
        >
          <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--muted)]">Previous</div>
          <div className="text-[14px] font-semibold leading-tight mt-0.5 line-clamp-2">{prev.name}</div>
        </Link>
      ) : (
        <div />
      )}
      {next ? (
        <Link
          href={next.href}
          className="rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-3 text-right active:bg-[var(--panel-2)]"
        >
          <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--muted)]">Next</div>
          <div className="text-[14px] font-semibold leading-tight mt-0.5 line-clamp-2">{next.name}</div>
        </Link>
      ) : (
        <Link
          href={`/day/${dayId}`}
          className="rounded-2xl border border-[var(--accent)] bg-[var(--panel)] p-3 text-right active:bg-[var(--panel-2)]"
        >
          <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--accent)]">Last one</div>
          <div className="text-[14px] font-semibold leading-tight mt-0.5">Back to {day.name} to finish</div>
        </Link>
      )}
    </nav>
  );
}
