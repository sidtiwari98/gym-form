import { notFound } from "next/navigation";
import Back from "@/components/Back";
import ExerciseNav from "@/components/ExerciseNav";
import GuideViewer from "@/components/GuideViewer";
import { ChevronRight } from "@/components/Icons";
import LogCard from "@/components/LogCard";
import { EXERCISES, getExercise } from "@/lib/exercises";
import { getDay, tone } from "@/lib/routine";
import { getGuideArt } from "@/lib/guide";
import { MUSCLE_LABEL, MUSCLE_LOCATION, type Checkpoint } from "@/lib/types";

export function generateStaticParams() {
  return EXERCISES.map((e) => ({ slug: e.slug }));
}

export default async function ExercisePage({
  params, searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ day?: string; i?: string }>;
}) {
  const { slug } = await params;
  const { day: dayId, i } = await searchParams;
  const ex = getExercise(slug);
  if (!ex) notFound();

  const art = getGuideArt(slug);
  const day = dayId ? getDay(dayId) : undefined;
  const index = i ? parseInt(i, 10) : NaN;

  return (
    <main className="pt-5" style={tone(day)}>
      <Back href={day ? `/day/${day.id}` : "/"}>{day ? day.name : "Home"}</Back>

      <header className="mb-4 px-1">
        <h1 className="text-[30px] font-extrabold tracking-tight leading-[1.1]">{ex.name}</h1>
        <p className="text-[15px] text-[var(--muted)] mt-1.5">
          {[ex.aka, ex.gear].filter(Boolean).join(" · ")}
        </p>
      </header>

      <LogCard slug={ex.slug} dayId={day?.id} index={Number.isNaN(index) ? undefined : index} />

      <h2 className="label mt-9 mb-3 px-1">How to do it</h2>

      {art && <GuideViewer ex={ex} art={art} />}

      <a
        href={videoSearch(ex.videoQuery ?? `${ex.name} proper form`)}
        target="_blank"
        rel="noreferrer"
        className="card mt-2.5 flex items-center justify-center gap-2 h-[54px] text-[16px] font-bold active:bg-[var(--panel-2)]"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" style={{ color: "var(--tone)" }}>
          <path d="M8 5.6v12.8a1 1 0 0 0 1.53.85l10.2-6.4a1 1 0 0 0 0-1.7l-10.2-6.4A1 1 0 0 0 8 5.6Z" />
        </svg>
        Watch real videos of this
      </a>

      <div className="card mt-2.5 overflow-hidden">
        <Fold title="Muscles worked">
          <div className="flex flex-wrap gap-1.5 mb-3">
            {ex.primary.map((m) => (
              <Tag key={m} color="var(--m1)">{MUSCLE_LABEL[m]}</Tag>
            ))}
            {(ex.secondary ?? []).map((m) => (
              <Tag key={m} color="var(--m2)">{MUSCLE_LABEL[m]}</Tag>
            ))}
          </div>
          <ul className="space-y-2">
            {[...ex.primary, ...(ex.secondary ?? [])].map((m) => (
              <li key={m}>
                <span className="font-bold">{MUSCLE_LABEL[m]}:</span>{" "}
                <span className="text-[var(--muted)]">{MUSCLE_LOCATION[m]}</span>
              </li>
            ))}
          </ul>
        </Fold>

        {ex.setup && ex.setup.length > 0 && (
          <Fold title="Setting up">
            <Checklist items={ex.setup} />
          </Fold>
        )}

        {ex.bodyPosition && ex.bodyPosition.length > 0 && (
          <Fold title="Body position, head to toe">
            <Checklist items={ex.bodyPosition} />
          </Fold>
        )}

        <Fold title="Form cues" open>
          <ol className="space-y-3">
            {ex.cues.map((c, n) => (
              <li key={n} className="flex gap-3">
                <span
                  className="shrink-0 w-6 h-6 rounded-lg text-[12px] font-extrabold grid place-items-center mt-0.5"
                  style={{ background: "color-mix(in srgb, var(--tone) 18%, transparent)", color: "var(--tone)" }}
                >
                  {n + 1}
                </span>
                <span>{c}</span>
              </li>
            ))}
          </ol>
        </Fold>

        <Fold title="Common mistakes">
          <ul className="space-y-3">
            {ex.mistakes.map((m, n) => (
              <li key={n} className="flex gap-3">
                <span className="shrink-0 mt-[9px] w-1.5 h-1.5 rounded-full bg-[var(--bad)]" />
                <span>{m}</span>
              </li>
            ))}
          </ul>
        </Fold>
      </div>

      {day && !Number.isNaN(index) && <ExerciseNav dayId={day.id} index={index} />}
    </main>
  );
}

/**
 * A YouTube search rather than one fixed video: a search for the exercise by
 * name always has current results, where a hard-coded link dies the day its
 * uploader removes it.
 */
function videoSearch(query: string): string {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
}

function Tag({ color, children }: { color: string; children: React.ReactNode }) {
  return (
    <span
      className="text-[13px] font-bold px-2.5 py-1 rounded-lg"
      style={{ background: `color-mix(in srgb, ${color} 20%, transparent)`, color }}
    >
      {children}
    </span>
  );
}

function Checklist({ items }: { items: Checkpoint[] }) {
  return (
    <ol className="space-y-3.5">
      {items.map((b, n) => (
        <li key={n}>
          <div className="text-[13px] font-bold" style={{ color: "var(--tone)" }}>
            {b.part}
          </div>
          <div className="mt-0.5">{b.text}</div>
        </li>
      ))}
    </ol>
  );
}

function Fold({ title, open, children }: { title: string; open?: boolean; children: React.ReactNode }) {
  return (
    <details className="fold" open={open}>
      <summary>
        <span className="flex-1">{title}</span>
        <ChevronRight />
      </summary>
      <div className="px-4 pb-5 text-[15px] leading-relaxed">{children}</div>
    </details>
  );
}
