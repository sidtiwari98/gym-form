import Link from "next/link";
import { notFound } from "next/navigation";
import Back from "@/components/Back";
import SessionWork from "@/components/SessionWork";
import { DAYS, getDay, tone } from "@/lib/routine";

export function generateStaticParams() {
  return DAYS.map((d) => ({ id: d.id }));
}

export default async function DayPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const day = getDay(id);
  if (!day) notFound();

  return (
    <main className="pt-5" style={tone(day)}>
      <Back href="/">Home</Back>

      <header className="card-tone p-5 mb-2.5">
        <div className="label" style={{ color: "var(--tone)" }}>
          {day.subtitle} · about {day.minutes} min
        </div>
        <h1 className="text-[40px] font-extrabold tracking-tight leading-none mt-2">{day.name}</h1>
        <p className="text-[15px] leading-relaxed text-[var(--muted)] mt-3">{day.blurb}</p>
      </header>

      <ul className="card p-4 mb-6 space-y-2 text-[14px] leading-snug">
        <Rule name="Warm up">10 min light cardio, then one light set of the first exercise.</Rule>
        <Rule name="Each set">Same weight for all 3 sets. Stop with 1–2 good reps left.</Rule>
        <Rule name="Short on time">Skip the last block.</Rule>
      </ul>

      <SessionWork day={day} />

      <Link
        href="/help"
        className="mt-7 block text-center text-[15px] font-semibold underline underline-offset-4"
        style={{ color: "var(--tone)" }}
      >
        Unsure about something? Open the coach notes
      </Link>
    </main>
  );
}

function Rule({ name, children }: { name: string; children: React.ReactNode }) {
  return (
    <li className="flex gap-3">
      <span className="shrink-0 w-[92px] font-bold" style={{ color: "var(--tone)" }}>
        {name}
      </span>
      <span>{children}</span>
    </li>
  );
}
