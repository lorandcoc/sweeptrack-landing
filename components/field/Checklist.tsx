"use client";

import { useState } from "react";
import Output from "./Output";
import s from "./Workbench.module.css";

const locations = {
  "Field": ["Agree which gate to use and where to park", "Mark crops, livestock and boundaries to avoid"],
  "Park": ["Confirm park hours, permitted tools and turf rules", "Get the current map and check temporary closures"],
  "Beach": ["Check local water levels, weather and a dry return route", "Identify closed dunes and the permitted stretch of sand"],
};

export default function Checklist() {
  const [location, choose] = useState(Object.keys(locations)[0] as keyof typeof locations);
  const [done, setDone] = useState<string[]>([]);
  const [notes, write] = useState("");
  const sections: [string, string[]][] = [
    ["Before leaving", [
      "Confirm the site manager, detecting permission and recovery rules",
      "Check heritage, conservation restrictions and reporting contacts",
      ...locations[location],
    ]],
    ["Pack and test", [
      "Detector, charged batteries and spare power",
      "Check coil cable, headphones and pinpointer",
      "Water, gloves, suitable footwear and first aid kit",
      "Phone, offline map, permission records and return time shared with someone",
      "Approved tools, numbered bags and a rubbish pouch",
    ]],
    ["Before leaving the site", [
      "Restore the ground, remove litter and check for loose gear",
      "Match photos to notes and follow the reporting procedure",
    ]],
  ];
  const total = sections.flatMap(([, tasks]) => tasks).length;
  const title = "Metal detecting checklist · " + location;
  const value = [title, ...sections.map(([name, tasks]) =>
    [name, ...tasks.map(task => (done.includes(task) ? "[x] " : "[ ] ") + task)].join("\n")), notes].filter(Boolean).join("\n\n");
  return (
    <>
      <div className={s.split}>
        <div className={s.sheet}>
          <label>Where are you going?<select value={location} onChange={e => { choose(e.target.value as keyof typeof locations); setDone([]); }}>
            {Object.keys(locations).map(place => <option key={place}>{place}</option>)}
          </select></label>
          <p className={s.sub}>Changing terrain resets the ticks. Your notes stay in place.</p>
          <strong aria-live="polite">{done.length} / {total} checked</strong>
          <progress className={s.progress} value={done.length} max={total} aria-label="Checklist progress" />
          <label>Extra items<textarea rows={4} value={notes} onChange={e => write(e.target.value)} /></label>
          <button type="button" onClick={() => setDone([])} disabled={!done.length}>Clear ticks</button>
        </div>
        <div className={s.grid}>
          {sections.map(([name, tasks]) => <section key={name} className={s.full}>
            <h3>{name}</h3>
            {tasks.map(task => <label key={task} className={s.tick}><input type="checkbox" checked={done.includes(task)}
              onChange={e => setDone(e.target.checked ? [...done, task] : done.filter(t => t !== task))} /><span>{task}</span></label>)}
          </section>)}
        </div>
      </div>
      <Output title={title} name="checklist" value={value} />
    </>
  );
}
