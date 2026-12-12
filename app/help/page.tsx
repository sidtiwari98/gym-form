import type { Metadata } from "next";
import Link from "next/link";
import { COACH } from "@/lib/coach";

export const metadata: Metadata = { title: "Coach notes · Gym Form" };

export default function HelpPage() {
  return (
    <main className="pt-6">
      <Link href="/" className="inline-flex items-center gap-1 text-[14px] text-[var(--muted)] -ml-1 mb-4">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path d="m15 6-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        Home
      </Link>

      <header className="mb-2">
        <h1 className="text-[27px] font-bold tracking-tight">Coach notes</h1>
        <p className="text-[14px] leading-relaxed text-[var(--muted)] mt-1">
          Every rule of the plan and the reason behind it. Tap a question to open it.
        </p>
      </header>

      {COACH.map((topic) => (
        <section key={topic.title} className="mt-6">
          <h2 className="text-[13px] font-bold uppercase tracking-wider text-[var(--muted)] mb-2.5">
            {topic.title}
          </h2>
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--panel)] divide-y divide-[var(--line)]">
            {topic.notes.map((n) => (
              <details key={n.q} className="group">
                <summary className="flex items-center gap-3 p-3.5 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                  <span className="flex-1 text-[15px] font-semibold leading-snug">{n.q}</span>
                  <svg
                    width="18" height="18" viewBox="0 0 24 24" fill="none"
                    className="shrink-0 text-[var(--muted)] transition-transform group-open:rotate-90"
                  >
                    <path d="m9 6 6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </summary>
                <div className="px-3.5 pb-4 space-y-2.5 text-[14px] leading-relaxed">
                  {n.a.map((block, i) =>
                    typeof block === "string" ? (
                      <p key={i}>{block}</p>
                    ) : (
                      <ul key={i} className="space-y-1.5">
                        {block.map((item, j) => (
                          <li key={j} className="flex gap-2.5">
                            <span className="shrink-0 mt-[9px] w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    ),
                  )}
                </div>
              </details>
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
