import Link from "next/link";
import { ChevronRight } from "@/components/Icons";
import { BackupStatus } from "@/components/Backup";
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

      <Link href="/backup" className="card mt-2.5 flex items-center gap-3.5 p-4 active:bg-[var(--panel-2)]">
        <div className="shrink-0 w-11 h-11 rounded-2xl bg-[var(--panel-2)] grid place-items-center">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path d="M12 15V4m0 0L8 8m4-4 4 4M5 14v4a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <div className="min-w-0 flex-1">
          <div className="text-[17px] font-bold">Back up and restore</div>
          <BackupStatus />
        </div>
        <ChevronRight className="text-[var(--muted)]" />
      </Link>
    </main>
  );
}
