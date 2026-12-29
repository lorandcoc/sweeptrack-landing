"use client";

import { useState } from "react";
import Output from "./Output";
import s from "./Workbench.module.css";

const fields = [
  ["Your name", "Your full name"],
  ["Owner or manager", "Recipient’s name"],
  ["Area and boundaries", "Field between the lane and the fence"],
  ["Dates and hours", "Proposed time"],
  ["How to reach you", "Your phone or email"],
  ["Proposed conditions", "Access, tools, handling of finds"],
];

export default function Permission() {
  const [values, set] = useState(fields.map(() => ""));
  const [name, owner, area, time, contact, terms] = values.map((value, i) => value.trim() || "[" + fields[i][0] + "]");
  const request = `Dear ${owner},

My name is ${name}. May I use a metal detector on ${area} during ${time}? Please confirm the boundaries, access route and any places to avoid. I would like to agree separately on whether I may recover signals and which tools I may use.

I will respect your conditions, leave the ground as I found it and follow all applicable rules, including reporting requirements. I will check any other permissions needed before visiting.

My proposed arrangements are below.
${terms}

Please let me know in writing whether you agree and what you would change. Thank you for considering my request.

${name}
${contact}`;
  return (
    <>
      <div className={s.split}>
        <div className={s.grid}>
          {fields.map(([label, hint], i) => {
            const props = { placeholder: hint, value: values[i], maxLength: 450, onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => set(values.map((v, j) => i === j ? e.target.value : v)) };
            return <label key={label} className={s.full}>{label}{i === 5 || i === 2 ? <textarea {...props} rows={3} /> : <input {...props} />}</label>;
          })}
          <p className={s.full + " " + s.sub}>Fill the brackets before sending. This is a draft request. Nothing is sent and no permission is granted.</p>
        </div>
        <div className={s.sheet}><h2>Your draft</h2><pre>{request}</pre></div>
      </div>
      <Output name="permission" title="Request for permission to detect" value={request} />
    </>
  );
}
