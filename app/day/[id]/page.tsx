import Link from "next/link";
import { notFound } from "next/navigation";
import SessionWork from "@/components/SessionWork";
import { DAYS, getDay } from "@/lib/routine";

export function generateStaticParams() {
  return DAYS.map((d) => ({ id: d.id }));
}

export default async function DayPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const day = getDay(id);
  if (!day) notFound();

  return (
    <main className="pt-6">
      <Link href="/" className="inline-flex items-center gap-1 text-[14px] text-[var(--muted)] -ml-1 mb-4">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path d="m15 6-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        Home
      </Link>

      <header className="mb-4">
        <div className="text-[13px] font-bold uppercase tracking-wider text-[var(--accent)]">
          {day.subtitle} · about {day.minutes} min
        </div>
        <h1 className="text-[27px] font-bold tracking-tight mt-0.5">{day.name}</h1>
        <p className="text-[14px] leading-relaxed text-[var(--muted)] mt-2">{day.blurb}</p>
      </header>

      <ul className="mb-4 rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-3.5 space-y-1.5 text-[13px] leading-relaxed">
        <li>
          <b>Warm up:</b> 10 min light cardio, then one light set of the first exercise.
        </li>
        <li>
          <b>Each set:</b> stop when you could do only 1–2 more good reps.
        </li>
        <li>
          <b>Short on time:</b> skip the last block.
        </li>
      </ul>

      <SessionWork day={day} />

      <Link
        href="/help"
        className="mt-6 block text-center text-[14px] font-semibold text-[var(--muted)] underline underline-offset-4"
      >
        Unsure about something? Open the coach notes
      </Link>
    </main>
  );
}
