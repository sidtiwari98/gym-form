import type { Metadata } from "next";
import Back from "@/components/Back";
import Backup from "@/components/Backup";

export const metadata: Metadata = { title: "Back up and restore · Gym Form" };

export default function BackupPage() {
  return (
    <main className="pt-5">
      <Back href="/">Home</Back>

      <header className="px-1 mb-5">
        <h1 className="text-[34px] font-extrabold tracking-tight leading-none">Back up and restore</h1>
        <p className="text-[15px] leading-relaxed text-[var(--muted)] mt-2.5">
          Your data lives only on this phone. Back it up about once a month, and before you delete
          the home screen shortcut or change phones.
        </p>
      </header>

      <Backup />
    </main>
  );
}
