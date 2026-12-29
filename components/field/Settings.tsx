"use client";

import { useState } from "react";
import Output from "./Output";
import s from "./Workbench.module.css";

// Mode labels follow each manufacturer’s English controls. No universal ID scale.
const machines = [
  { model: "Minelab EQUINOX 900", modes: ["Park 1", "Park 2", "Field 1", "Field 2", "Beach 1", "Beach 2"], source: "https://www.minelab.com/tech-specs/equinox-900/",
    test: "Sweep a coin beside a pull tab in Park 1. Repeat in Park 2 at the same speed. Can you hear both targets separately?" },
  { model: "Nokta SIMPLEX Ultra", modes: ["Park", "Field", "4 Tone", "99 Tone", "Beach", "All Metal"], source: "https://www.noktadetectors.com/wp-content/file-download/simplex-new-generation/simplex-new-generation-user-manual-en.pdf",
    test: "Try 4 Tone and 99 Tone on three different coins. Write down which sounds you can distinguish without looking at the screen." },
  { model: "Nokta The LEGEND", modes: ["Park", "Field", "Beach", "Goldfield"], source: "https://www.noktadetectors.com/wp-content/file-download/the-legend/the-legend-user-manual-en.pdf",
    test: "Start in Park with Multi selected. Compare a clear patch and a patch with a coin. Note any chatter before changing sensitivity one step." },
  { model: "Garrett ACE 400", modes: ["Coins", "Zero-Disc", "Custom"], source: "https://garrett.com/sites/default/files/2019-11/1534300_ace_400_manual_english.pdf",
    test: "Pass the same local coin and a piece of foil under the coil in Coins and Zero-Disc. Record which sounds disappear." },
  { model: "Minelab VANQUISH 440", modes: ["Coin", "Jewellery", "Relic", "Custom"], source: "https://www.minelab.com/tech-specs/vanquish-440/",
    test: "Compare Coin and Jewellery with your own ring and a pull tab on a clean mat. Keep their orientation fixed for each pass." },
];
const fields = ["Coil", "Ground conditions", "Sensitivity", "Other settings", "What changed?"];

function Card({ machine }: { machine: typeof machines[number] }) {
  const [mode, setMode] = useState(machine.modes[0]);
  const [record, setRecord] = useState(fields.map(() => ""));
  const value = [machine.model + " · " + mode, machine.test, ...fields.map((f,i) => f + "\n" + (record[i] || "___________________")), machine.source].join("\n\n");
  return (
    <>
      <div className={s.split}>
        <div className={s.grid}>
          <label className={s.full}>Mode to record<select value={mode} onChange={e => setMode(e.target.value)}>
            {machine.modes.map(m => <option key={m}>{m}</option>)}
          </select></label>
          {fields.map((field, i) => <label key={field} className={i === 4 ? s.full : ""}>{field}
            <input value={record[i]} onChange={e => setRecord(record.map((v,j) => i === j ? e.target.value : v))} />
          </label>)}
        </div>
        <div className={s.sheet}>
          <div className={s.tag}>{machine.model}</div>
          <h2>A test to try</h2>
          <p>{machine.test}</p>
          <p className={s.sub}>Use known objects in a controlled, permitted space. Keep the coil height constant and change one variable at a time.</p>
          <p><a href={machine.source} target="_blank" rel="noopener noreferrer">Manufacturer’s reference ↗</a></p>
        </div>
      </div>
      <Output name="settings" title={machine.model + " · " + mode} value={value} />
    </>
  );
}

export default function Settings() {
  const [index, select] = useState(0);
  return (
    <>
      <label>Detector<select value={index} onChange={e => select(Number(e.target.value))}>
        {machines.map((m, i) => <option key={m.model} value={i}>{m.model}</option>)}
      </select></label>
      <p className={s.sub}>A selection of modes for each model. Save your card before switching detectors. The fields will reset.</p>
      <Card key={index} machine={machines[index]} />
    </>
  );
}
