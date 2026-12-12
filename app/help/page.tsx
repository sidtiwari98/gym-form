import type { Metadata } from "next";
import Back from "@/components/Back";
import { ChevronRight } from "@/components/Icons";
import { COACH } from "@/lib/coach";

export const metadata: Metadata = { title: "Coach notes · Gym Form" };

export default function HelpPage() {
  return (
    <main className="pt-5">
      <Back href="/">Home</Back>

      <header className="px-1">
        <h1 className="text-[34px] font-extrabold tracking-tight leading-none">Coach notes</h1>
        <p className="text-[15px] leading-relaxed text-[var(--muted)] mt-2.5">
          Every rule of the plan and the reason behind it. Tap a question to open it.
        </p>
      </header>

      {COACH.map((topic) => (
        <section key={topic.title} className="mt-8">
          <h2 className="label mb-3 px-1">{topic.title}</h2>
          <div className="card overflow-hidden">
            {topic.notes.map((n) => (
              <details key={n.q} className="fold">
                <summary>
                  <span className="flex-1">{n.q}</span>
                  <ChevronRight />
                </summary>
                <div className="px-4 pb-5 space-y-3 text-[15px] leading-relaxed">
                  {n.a.map((block, i) =>
                    typeof block === "string" ? (
                      <p key={i}>{block}</p>
                    ) : (
                      <ul key={i} className="space-y-2">
                        {block.map((item, j) => (
                          <li key={j} className="flex gap-3">
                            <span className="shrink-0 mt-[10px] w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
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
