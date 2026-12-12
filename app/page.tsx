import Link from "next/link";
import { ChevronRight } from "@/components/Icons";
import NextUp from "@/components/NextUp";

export default function Home() {
  return (
    <main className="pt-9">
      <header className="mb-5 px-1">
        <h1 className="text-[34px] font-extrabold tracking-tight leading-none">Gym Form</h1>
        <p className="text-[15px] text-[var(--muted)] mt-2">
          Four sessions, in order. Do the next one each time you go.
        </p>
      </header>

      <NextUp />

      <Link href="/help" className="card mt-2.5 flex items-center gap-3.5 p-4 active:bg-[var(--panel-2)]">
        <div className="shrink-0 w-11 h-11 rounded-2xl bg-[var(--panel-2)] grid place-items-center text-[20px] font-extrabold">
          ?
        </div>
        <div className="min-w-0 flex-1">
          <div className="text-[17px] font-bold">Coach notes</div>
          <div className="text-[13px] text-[var(--muted)] mt-0.5">
            Rest times, adding weight, missed days, lower back, fat loss
          </div>
        </div>
        <ChevronRight className="text-[var(--muted)]" />
      </Link>
    </main>
  );
}
