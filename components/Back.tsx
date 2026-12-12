import Link from "next/link";
import { ChevronLeft } from "./Icons";

/** The way back up, as a pill big enough to hit with a thumb. */
export default function Back({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-1 h-10 pl-2 pr-4 -ml-1 mb-4 rounded-full bg-[var(--panel)] text-[15px] font-semibold shadow-[var(--shadow)] active:bg-[var(--panel-2)]"
    >
      <ChevronLeft />
      {children}
    </Link>
  );
}
