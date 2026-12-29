"use client";

import { useState } from "react";
import Output from "./Output";
import s from "./Workbench.module.css";

const labels = ["Active minutes", "Signals checked", "Matching signals"];
const visits = ["First pass", "Second pass"];
const format = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 });

function summarize(values: string[]) {
  if (values.some(v => !v)) return null;
  const [minutes, signals, matched] = values.map(Number);
  if (!values.every(v => Number.isSafeInteger(Number(v)) && Number(v) >= 0) || minutes < 1 || matched > signals) {
    return { error: "Use whole numbers, at least one minute and no more matches than signals." };
  }
  return {
    pace: format.format(signals * 60 / minutes),
    rate: format.format(matched * 60 / minutes),
    share: signals ? format.format(matched * 100 / signals) + "%" : "No signals",
  };
}

export default function Compare() {
  const [topic, setTopic] = useState("");
  const [notes, setNotes] = useState("");
  const [rows, update] = useState([["","",""], ["","",""]]);
  const results = rows.map(summarize);
  const title = "Two-pass field test";
  const report = results.map(r => {
    if (!r) return "Fill in all three counts to compare passes.";
    if (r.error) return r.error;
    return r.pace + " signals/hour · " + r.rate + " matches/hour · " + r.share + " match rate";
  });
  const ready = results.every(r => r && !r.error);
  const difference = Number(rows[1][2]) - Number(rows[0][2]);
  const conclusion = difference === 0 ? "Both passes yielded the same number of matches." :
    (difference > 0 ? visits[1] : visits[0]) + " had more matches. Difference " + Math.abs(difference) + ".";
  const value = [title, topic, ...rows.map((row,i) => [visits[i], ...row.map((v,j) => labels[j] + " · " + v), report[i]].join("\n")), conclusion, notes].filter(Boolean).join("\n\n");
  return (
    <>
      <p>Pick a target such as a modern coin. Walk the same permitted strip twice, turning 90° for the second pass. Count each checked signal once, and mark a match only when confirmed. Exclude breaks.</p>
      <label>What counts as a match?<input value={topic} onChange={e => setTopic(e.target.value)} /></label>
      <div className={s.split}>
        {rows.map((row,i) => <fieldset key={i} className={s.sheet}>
          <legend className={s.tag}>{visits[i]}</legend>
          {labels.map((label,j) => <label key={label}>{label}<input type="number" inputMode="numeric" min={j ? 0 : 1} step="1" value={row[j]}
            onChange={e => update(rows.map((other,k) => i === k ? row.map((v,l) => j === l ? e.target.value : v) : other))} /></label>)}
          <p aria-live="polite" className={results[i]?.error ? s.warn : ""}>{report[i]}</p>
        </fieldset>)}
      </div>
      {ready && <h2 aria-live="polite">{conclusion}</h2>}
      <p className={s.sub}>Compare the hourly rates if your visits differed in length. Removing objects during the first pass changes the second. These counts cannot measure exact ground coverage or prove one setting is better.</p>
      <label>Direction, settings and conditions<textarea value={notes} onChange={e => setNotes(e.target.value)} /></label>
      {ready && <Output name="field-test" title={title} value={value} />}
    </>
  );
}
