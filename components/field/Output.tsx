"use client";

import { Check, Copy, Download, Printer } from "lucide-react";
import { useState } from "react";
import styles from "./Workbench.module.css";

export function csv(rows: string[][]) {
  // Neutralize formula prefixes before opening free-form notes in a spreadsheet.
  return "\uFEFF" + rows.map(row => row.map(cell => {
    const safe = /^[\s\u0000-\u001f]*[=+@-]/.test(cell) ? "'" + cell : cell;
    return '"' + safe.replaceAll('"', '""') + '"';
  }).join(",")).join("\r\n");
}

export function download(name: string, value: string, sheet = false) {
  const blob = new Blob([value], { type: (sheet ? "text/csv" : "text/plain") + ";charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "SweepTrack-" + name + (sheet ? ".csv" : ".txt");
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 10_000);
}

export default function Output({ title, name, value, rows }: {
  title: string; name: string; value: string; rows?: string[][];
}) {
  const [status, setStatus] = useState<"copied" | "select" | null>(null);
  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setStatus("copied");
      setTimeout(() => setStatus(null), 3000);
    } catch { setStatus("select"); }
  }
  return (
    <>
      <div className={styles.actions}>
        <button type="button" className={styles.primary} onClick={() => rows ? download(name, csv(rows), true) : download(name, value)}>
          <Download />{rows ? "Download CSV" : "Save text"}
        </button>
        <button type="button" onClick={copy}>{status === "copied" ? <Check /> : <Copy />}<span aria-live="polite">{status === "copied" ? "Copied" : "Copy"}</span></button>
        <button type="button" onClick={() => window.print()}><Printer />Print / PDF</button>
      </div>
      {status === "select" && <label>Select this text to copy it<textarea readOnly value={value} onFocus={e => e.currentTarget.select()} rows={6} /></label>}
      <div className={styles.print}>
        <h2>{title}</h2>
        {value.split("\n\n").map((part, i) => <p key={i}>{part}</p>)}
      </div>
    </>
  );
}
