"use client";

import { useState } from "react";
import { getDay } from "@/lib/routine";
import { daysSince, exportData, importData, markBackedUp, useLastBackup, useLog } from "@/lib/store";

function ago(iso: string): string {
  const days = daysSince(iso);
  if (days === 0) return "today";
  if (days === 1) return "yesterday";
  return `${days} days ago`;
}

/** One line for the home screen: when the last backup was, and a nudge once it's old. */
export function BackupStatus() {
  const last = useLastBackup();
  const stale = typeof last === "string" && daysSince(last) >= 30;
  return (
    <div className={`text-[13px] mt-0.5 ${stale ? "font-semibold text-[var(--upper)]" : "text-[var(--muted)]"}`}>
      {last === undefined
        ? " "
        : last === null
          ? "Not backed up yet"
          : stale
            ? `Last backup ${ago(last)}. Time for a new one.`
            : `Last backup ${ago(last)}`}
    </div>
  );
}

/**
 * Copy the phone's data out as text, and paste it back in.
 *
 * The share sheet is tried first because on an iPhone it leads straight to
 * Notes or Files. Where it's missing the text goes to the clipboard, and it's
 * always shown in a box too, so it can be copied by hand if both fail.
 */
export default function Backup() {
  const log = useLog();
  const last = useLastBackup();
  const [made, setMade] = useState<{ text: string; how: string } | null>(null);
  const [paste, setPaste] = useState("");
  const [armed, setArmed] = useState(false);
  const [result, setResult] = useState<{ ok: boolean; text: string } | null>(null);

  const weights = log ? Object.keys(log.sets).length : 0;
  const settings = log ? Object.values(log.gear).filter((g) => g.setting || g.note).length : 0;

  const backUp = async () => {
    const text = exportData();
    let how = "";
    try {
      if (navigator.share) {
        await navigator.share({ title: "Gym Form backup", text });
        how = "Shared. Make sure you saved it somewhere you will find it, like Notes.";
      }
    } catch {
      // Closing the share sheet lands here; fall through to the clipboard.
    }
    if (!how) {
      try {
        await navigator.clipboard.writeText(text);
        how = "Copied. Now open Notes and paste it into a note.";
      } catch {
        how = "Hold your finger on the text below, choose Select All, then Copy. Paste it into Notes.";
      }
    }
    markBackedUp();
    setMade({ text, how });
  };

  const restore = () => {
    if (!armed) {
      setArmed(true);
      return;
    }
    const r = importData(paste, (id) => !!getDay(id));
    setArmed(false);
    if (r.ok) {
      setPaste("");
      setResult({ ok: true, text: `Restored. Weights: ${r.weights}. Machine settings or notes: ${r.settings}.` });
    } else {
      setResult({ ok: false, text: r.error });
    }
  };

  return (
    <div>
      <section className="card p-5">
        <h2 className="text-[20px] font-extrabold">Back up</h2>
        <p className="text-[15px] leading-relaxed text-[var(--muted)] mt-1.5">
          Saves your weights, machine settings, notes and your place in the queue as text. Keep that
          text in your Notes app.
        </p>
        <p className="text-[14px] mt-3 min-h-[21px]">
          {log === undefined
            ? ""
            : `On this phone now — weights: ${weights}, machine settings or notes: ${settings}.`}
        </p>
        <button onClick={backUp} disabled={log === undefined} className="btn-tone mt-4">
          Back up now
        </button>
        {made && (
          <>
            <p className="text-[15px] font-semibold leading-relaxed mt-4" style={{ color: "var(--lower)" }}>
              {made.how}
            </p>
            <textarea
              readOnly
              value={made.text}
              onFocus={(e) => e.currentTarget.select()}
              rows={4}
              className="field mt-3 h-auto py-3 text-[13px] font-normal font-mono leading-snug break-all"
              aria-label="Backup text"
            />
          </>
        )}
        <p className="text-[13px] text-[var(--muted)] mt-3 min-h-[20px]">
          {last === undefined ? "" : last === null ? "No backup made yet." : `Last backup: ${ago(last)}.`}
        </p>
      </section>

      <section className="card p-5 mt-2.5">
        <h2 className="text-[20px] font-extrabold">Restore</h2>
        <p className="text-[15px] leading-relaxed text-[var(--muted)] mt-1.5">
          Copy the backup text from your Notes app and paste it here. This replaces everything
          saved on this phone.
        </p>
        <textarea
          value={paste}
          onChange={(e) => {
            setPaste(e.target.value);
            setArmed(false);
            setResult(null);
          }}
          rows={4}
          placeholder="Paste your backup text here"
          className="field mt-4 h-auto py-3 text-[14px] font-normal leading-snug"
          aria-label="Paste backup text"
        />
        <button
          onClick={restore}
          disabled={!paste.trim()}
          className="mt-3 w-full h-[54px] rounded-[18px] text-[17px] font-bold disabled:opacity-40"
          style={
            armed
              ? { background: "var(--bad)", color: "var(--on-tone)" }
              : { background: "var(--panel-2)", color: "var(--text)" }
          }
        >
          {armed ? "Tap again to replace my data" : "Restore"}
        </button>
        {result && (
          <p
            className="text-[15px] font-semibold leading-relaxed mt-3"
            style={{ color: result.ok ? "var(--lower)" : "var(--bad)" }}
          >
            {result.text}
          </p>
        )}
      </section>
    </div>
  );
}
