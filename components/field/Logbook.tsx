"use client";

import { useRef, useState } from "react";
import Output from "./Output";
import s from "./Workbench.module.css";

export default function Logbook({ targets }: { targets: boolean }) {
  const headers = targets
    ? ["Sample object", "Gap (cm)", "ID at 0°", "ID at 90°", "Tone / notes"]
    : ["Bag no.", "Photo no.", "Find", "Depth (cm)", "ID / tone", "Notes"];
  const fields = targets
    ? ["Detector", "Coil and mode", "Test conditions"]
    : ["Date", "Session name", "Detector and mode"];
  const [context, setContext] = useState(fields.map(() => ""));
  const [rows, setRows] = useState(() => [0,1,2].map(id => ({ id, data: headers.map(() => "") })));
  const nextId = useRef(3);
  const title = targets ? "Target ID chart" : "Finds log";
  const record = (labels: string[], entries: string[]) => labels.map((label, i) => label + " · " + (entries[i] || "________")).join("\n");
  const value = [title, record(fields, context), ...rows.map(({ data }, i) => "#" + (i + 1) + "\n" + record(headers, data))].join("\n\n");
  return (
    <>
      <p>{targets
        ? "Test a coin, ring and pull tab you own. Turn the coil path through 90° for the second reading. Keep the same gap and write down a range if the ID moves. Similar numbers can come from different metals."
        : "Give the session a private nickname. Use one line per find. Match the number on each bag to a photo before packing up. Follow local reporting and handling rules."}</p>
      <div className={s.grid}>
        {fields.map((label,i) => <label key={label}>{label}
          <input type={!targets && !i ? "date" : "text"} value={context[i]} onChange={e => setContext(context.map((v,j) => i === j ? e.target.value : v))} />
        </label>)}
      </div>
      {rows.map(({id,data},i) => (
        <fieldset key={id} className={s.row}>
          <legend className={s.tag}>Entry {i+1}</legend>
          {headers.map((header,j) => <label key={header}>{header}
            <input value={data[j]} onChange={e => setRows(rows.map(row => row.id !== id ? row : { id, data: data.map((v,k) => j === k ? e.target.value : v) }))} />
          </label>)}
          {rows.length > 1 && <button className={s.small} type="button" aria-label={"Remove entry " + (i+1)} onClick={() => {
            if (!data.some(Boolean) || window.confirm("Remove this entry?")) setRows(rows.filter(r => r.id !== id));
          }}>Remove</button>}
        </fieldset>
      ))}
      <div><button type="button" onClick={() => setRows([...rows, { id: nextId.current++, data: headers.map(() => "") }])}>+ Add entry</button></div>
      <Output title={title} name={targets ? "VDI" : "logbook"} value={value} rows={[[...fields, ...headers], ...rows.map(r => [...context, ...r.data])]} />
    </>
  );
}
