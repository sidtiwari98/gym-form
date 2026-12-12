import Link from "next/link";
import NextUp from "@/components/NextUp";

export default function Home() {
  return (
    <main className="pt-8">
      <header className="mb-5">
        <h1 className="text-[27px] font-bold tracking-tight">Gym Form</h1>
        <p className="text-[14px] text-[var(--muted)] mt-1">
          Four sessions, in order. Do the next one each time you go.
        </p>
      </header>

      <NextUp />

      <Link
        href="/help"
        className="mt-8 flex items-center gap-3 rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-3.5 active:bg-[var(--panel-2)]"
      >
        <div className="shrink-0 w-10 h-10 rounded-xl bg-[var(--panel-2)] grid place-items-center text-[18px] font-bold text-[var(--accent)]">
          ?
        </div>
        <div className="min-w-0 flex-1">
          <div className="font-semibold">Coach notes</div>
          <div className="text-[13px] text-[var(--muted)]">
            Rest times, adding weight, missed days, lower back, fat loss
          </div>
        </div>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="shrink-0 text-[var(--muted)]">
          <path d="m9 6 6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </Link>
    </main>
  );
}
