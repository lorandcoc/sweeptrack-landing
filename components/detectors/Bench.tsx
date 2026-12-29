import { ArrowUpRight, ChevronDown } from "lucide-react";
import styles from "./Bench.module.css";

const minelabSpecs = "https://usa.minelab.com/tech-specs/manticore/";
const minelabUpdate = "https://usa.minelab.com/manticore-software-upgrade";
const xpUpdate = "https://www.xpmetaldetectors.com/en/ba/the-blog/deus-ii-v4-0-update.php";

const detectors = [
  {
    brand: "Minelab",
    model: "MANTICORE",
    setup: "M11 coil",
    manual:
      "https://usa.minelab.com/media/minelab/global-website/product-manuals/3228-0200/user-guides/4901-0428-2_Inst_Manual_Manticore_EN.pdf",
  },
  {
    brand: "XP",
    model: "DEUS II",
    setup: "FMF 28 coil + RC",
    manual: "https://www.xpmetaldetectors.com/uploads/files/document/gb-rc-deusii.pdf",
  },
].map((detector) => ({ ...detector, name: `${detector.brand} ${detector.model}` }));

type Source = [label: string, url: string];

type Topic = {
  title: string;
  summary: [string, string];
  rows: [feature: string, manticore: string, deus: string][];
  pages: [string[], string[]];
  supplements?: [Source | null, Source | null];
};

const topics: Topic[] = [
  {
    title: "Signal path",
    summary: ["Cabled control pod", "Wireless remote"],
    rows: [
      [
        "At the coil",
        "The 11-inch M11 connects to the back of the control pod. The plug seats with its arrow up and a retaining ring locks it in place.",
        "The 28 cm coil has its own battery. XP Link sends its readings to the remote by radio at 2.40 to 2.48 GHz. The system chooses from 36 channels.",
      ],
      [
        "At the handle",
        "Two soft keys sit below a 3.5-inch colour LCD. A third shortcut sits on the side. From the Detect screen, use left and right for sensitivity or down for Pinpoint.",
        "The remote control (RC) slides onto the handle. Use − and + to change programs. Tap the centre crosshair to pinpoint or hold it for ground balance.",
      ],
      [
        "At the pivot",
        "Two washers sit in the coil bracket. The shaft fork fits over the bracket. Wind the cable up the shaft and leave enough slack for the coil to tilt freely.",
        "Fit a rubber washer inside the lower stem and secure the joint with a screw and spacer. For land searches, the shaft needs no coil cable.",
      ],
    ],
    pages: [
      ["6", "9–11", "80"],
      ["9–11", "23", "31", "41", "43", "45"],
    ],
  },
  {
    title: "Dimensions and fit",
    summary: ["63–144 cm detector", "58–130 cm stem"],
    rows: [
      [
        "Length",
        "Minelab measures the complete detector. Two camlocks secure three carbon-fibre sections. Stop at the red extension marks.",
        "XP measures the S-Telescopic stem alone. The coil projects past its lower end, so the two published lengths use different endpoints.",
      ],
      [
        "Weight",
        "Minelab lists the detector at 1.3 kg. The standard configuration includes the M11 coil and its skid plate.",
        "XP lists 470 g for the FMF 28, 370 g for the standard stem and 150 g for the RC with battery. The manual gives no total for this configuration.",
      ],
      [
        "Arm support",
        "Unlock the SCORPION armrest and slide it to just below the elbow. Reverse the strap for left-handed use.",
        "A single screw holds the armrest in one of three positions on this stem. Moving the RC to the hip case takes 150 g off the handle.",
      ],
    ],
    pages: [
      ["6", "9", "80"],
      ["9–10", "43", "45"],
    ],
  },
  {
    title: "Frequencies",
    summary: ["Multi-IQ+", "Fast Multi Frequency (FMF)"],
    rows: [
      [
        "Search programs",
        "All 10 modes start in Multi-IQ+. Five cover inland terrain, four cover beaches and one targets goldfields.",
        "Eleven factory programs combine frequencies. Program 7, DEUS MONO, runs one at a time. Save custom programs in slots 13 to 24.",
      ],
      [
        "Single frequency",
        "All-Terrain offers 5, 10, 15, 20 and 40 kHz. Goldfield offers 20 or 40 kHz. Beach always uses Multi-IQ+.",
        "On the FMF 28, DEUS MONO has seven main frequencies with seven settings each. That gives 49 choices from 4.0 to 45.4 kHz.",
      ],
      [
        "Target size",
        "In lightly mineralised soil, try 5 kHz for a large silver coin. For fine gold jewellery close to the surface, try 20 or 40 kHz.",
        "FMF offers upper limits of 14, 24 or 40 kHz. DEEP HC tops out at 14 kHz for targets like coin clusters. BEACH SENS reaches 40 kHz for small targets.",
      ],
    ],
    pages: [
      ["16–19", "42–43", "83"],
      ["12–13", "18–19", "31", "43"],
    ],
  },
  {
    title: "Target ID",
    summary: ["2D ID Map and Target Trace", "Target index and XY trace"],
    rows: [
      [
        "Read the screen",
        "Conductivity runs from 0 to 99 across the map. The vertical axis has 50 ferrous segments. Many coins plot near the centre line, nails above it and steel bottle caps below.",
        "The target index runs from 0 to 99. The F/NF graph shows ferrous or non-ferrous signal strength. Switch to XY to examine the shape of the response.",
      ],
      [
        "Look closer",
        "Darker marks mean stronger signals. A trace fades over five seconds. Single frequency simplifies the map and turns off Ferrous Limits.",
        "The XY display has 10 zoom levels. Lower zoom hides weaker traces, which can make a strong, irregular signal easier to follow.",
      ],
      [
        "Reject a target",
        "Minelab illustrates a pull tab at ID 30 and a US quarter at 88. Rejecting the tab’s range can also silence jewellery that produces a similar response.",
        "Multi-Notch can silence up to three ID ranges. In Full Tones, the discrimination setting marks a change in tone. Gold Field and Relic use Iron Amplitude Rejection.",
      ],
      [
        "Locate the centre",
        "Five chevrons estimate depth. Pinpoint ignores discrimination and narrows the audible response with each pass while the map keeps updating.",
        "Pinpoint works with the coil still. Retune just off the target’s centre to narrow the response, then check with a second pass at right angles.",
      ],
    ],
    pages: [
      ["22", "24–31", "52"],
      ["9", "11", "14–17", "25", "29"],
    ],
    supplements: [["ID specifications", minelabSpecs], null],
  },
  {
    title: "Nearby targets",
    summary: ["Recovery Speed 0–8", "Reactivity 0–5"],
    rows: [
      [
        "Coin beside a nail",
        "Raise Recovery Speed to hear the gap between targets. All-Terrain Fast starts at 7 and General at 5. Faster recovery can cost depth and ID accuracy.",
        "FAST starts at 3 and GENERAL at 2. In GENERAL, XP suggests 2.5 or 3 for a shorter sound in iron and 1 or 1.5 for a longer response in clean ground.",
      ],
      [
        "Firmware options",
        "Minelab added the Stabiliser in a software update. In All-Terrain with Multi-IQ+, raise it from 0 towards 12 to reduce false signals from iron.",
        "With compatible firmware and XP stereo headphones, Multi-Reactivity lets you hear two recovery settings at once. XP lists the WS6 ST, WSA-ST and WSA XL ST.",
      ],
      [
        "Iron interference",
        "Upper Ferrous Limits run from 0 to 14 and lower limits from 0 to 9. Tightening the upper limit to reject a nail can also hide a nearby coin.",
        "Where available, the Silencer ranges from −3 to 7. Increasing it filters short spikes from iron. Lower it if a repeatable coin signal disappears beside a nail.",
      ],
    ],
    pages: [
      ["29", "51–52", "59", "80", "83"],
      ["12", "17", "20–21", "43", "46"],
    ],
    supplements: [
      ["Stabiliser update", minelabUpdate],
      ["V4.0 compatibility", xpUpdate],
    ],
  },
  {
    title: "Audio feedback",
    summary: ["Four audio themes", "Tones, Pitch and Full Tones"],
    rows: [
      [
        "Pitch",
        "Normal and Enhanced use target ID. In Depth, a stronger non-ferrous response sounds higher. Prospecting also follows signal strength.",
        "Full Tones follows conductivity. Pitch mode follows signal strength, so a small or distant target can sound lower and quieter.",
      ],
      [
        "Fine adjustments",
        "Normal and Enhanced let you divide IDs into one, two or five regions. Each region can use a fixed pitch or a range of pitches that follow ID.",
        "Audio Response runs from 0 to 7. Raising it makes faint targets louder without adding depth. At high settings, it becomes harder to judge distance by ear.",
      ],
      [
        "Outputs",
        "Listen through the speaker, wired 3.5 mm headphones or a low-latency ML 105 wireless set. The handgrip can vibrate on a hit.",
        "The RC supports a speaker, wireless and wired headphones, and the BH-01 bone conduction headset. Each output has its own four-band equaliser.",
      ],
    ],
    pages: [
      ["44–45", "48–49", "68–69", "80"],
      ["16", "22", "26", "35", "43"],
    ],
  },
  {
    title: "Ground and noise",
    summary: ["Noise Cancel", "Frequency Scan"],
    rows: [
      [
        "Electrical noise",
        "Run Noise Cancel after changing mode or frequency. Automatic, continuous auto and manual selection cover 19 channels from −9 to +9.",
        "Enable automatic Frequency Scan to find a quieter channel when changing programs or switching the main DEUS MONO frequency.",
      ],
      [
        "Soil minerals",
        "Ground Balance ranges from −9 to 99. Auto samples one patch. Tracking keeps adjusting as soil changes, useful in mineralised goldfields.",
        "Hold the crosshair and pump the coil over clear ground for Grab. Tracking follows gradual changes. Manual balance is available only in DEUS MONO.",
      ],
      [
        "Wet sand",
        "Select Beach Surf & Seawater for moving salt water. A faster recovery setting can quiet the surf at the cost of some depth.",
        "Diving, Beach and Beach Sens provide Salt Sens from 1 to 9. Lower it first for salt chatter. Signals from low conductors can soften too.",
      ],
      [
        "Sensitivity",
        "The range is 1 to 35, with 20 as the starting point. At 31 and above the number turns red because extra noise can bury a weak target.",
        "The scale runs from 0 to 99. XP describes 70 to 90 as common in the field. GENERAL starts at 95. Reduce sensitivity near power lines if interference persists.",
      ],
    ],
    pages: [
      ["18", "21", "59–63", "80"],
      ["13", "18", "23–24", "30", "46"],
    ],
  },
  {
    title: "Power and water",
    summary: ["IP68 to 5 m, assembled", "IP68 to 20 m with dive plug"],
    rows: [
      [
        "Battery",
        "The grip holds a 3.7 V, 6,800 mAh lithium-ion pack. A magnetic USB lead connects to the back of the pod. Allow about seven hours with a high-capacity USB charger.",
        "The FMF 28 and remote each carry a 700 mAh lithium-polymer battery. A charging clip fits the coil contacts.",
      ],
      [
        "Time in use",
        "About 10 hours per charge. All-Terrain High Conductors draws more power and can shorten that by about an hour.",
        "The coil lasts about 8 hours in DEEP HC or DIVING, 12 in other FMF programs and 10 to 20 in MONO. The RC manual estimates 30 hours on wireless output or 15 with the speaker or BH-01.",
      ],
      [
        "Water seals",
        "The supplied shaft completes the battery seal. Fit the waterproof cap to the headphone socket or connect Minelab waterproof headphones. Keep the ML 105 dry.",
        "Use grey RC plug no. 1 down to 1 m and red plug no. 2 for dives to 20 m. Rinse with fresh water and dry the detector before refitting the grey plug on land to equalise pressure.",
      ],
      [
        "Submerged coil",
        "The M11 uses the same wired connection underwater. After a beach search, rinse all detector parts with fresh water.",
        "Fit the aerial along the D044 stem between the coil and RC to relay radio signals underwater. XP allows an exception when the coil is only a few centimetres below the surface.",
      ],
      [
        "Temperature",
        "−10 to 40 °C in use. Charge between 0 and 40 °C.",
        "0 to 40 °C for operation and charging.",
      ],
    ],
    pages: [
      ["9", "13", "69", "77–78", "80"],
      ["3", "26", "37–38", "40–41", "43"],
    ],
    supplements: [["Battery specifications", minelabSpecs], null],
  },
];

const sources: { title: string; links: Source[] }[] = [
  {
    title: "Detection principles",
    links: [
      [
        "Eddy currents and the return signal",
        "https://www.minelab.com/media/wysiwyg/Downloads-global/articles/KBA_01-2_Basic_Metal_Detector_Operation.pdf",
      ],
      ["Double-D coil patterns", "https://usa.minelab.com/blog/article/a-crash-course-in-everything-coils"],
      ["Minelab patent register", "https://www.minelab.com/patents"],
    ],
  },
  {
    title: "Minelab MANTICORE",
    links: [
      ["M11 coil, part 3011-0446", "https://usa.minelab.com/m11-double-d-11-inch-round-coil-for-manticore"],
      ["Technical specifications", minelabSpecs],
      ["Product photos and controls", "https://www.minelab.com/manticore"],
      ["Coil design, US20250155599A1", "https://patents.google.com/patent/US20250155599A1/en"],
    ],
  },
  {
    title: "XP DEUS II",
    links: [
      ["FMF 28 coil specifications", "https://www.xpmetaldetectors.com/en/produit/xp-11-fmf-coil.php"],
      [
        "Standard S-Telescopic stem",
        "https://www.xpmetaldetectors.com/en/produit/s-telescopic-stem-deus-ii.php",
      ],
      ["Wireless system", "https://www.xpmetaldetectors.com/en/gamme/deus-ii-detectors.php"],
      ["Wireless design, EP1990658B1", "https://patents.google.com/patent/EP1990658B1/en"],
    ],
  },
];

function SourceLink({ source: [label, url] }: { source: Source }) {
  return (
    <a href={url} target="_blank" rel="noopener noreferrer">
      {label}
      <span className="sr-only"> (opens in a new tab)</span>
      <ArrowUpRight size={14} aria-hidden="true" />
    </a>
  );
}

export default function Bench() {
  return (
    <section className={styles.bench} aria-labelledby="compare-title" id="compare">
      <div className={styles.inner}>
        <div className={styles.intro}>
          <div>
            <p className={styles.eyebrow}>03 / Technical reference</p>
            <h2 id="compare-title">Two ways to read the ground</h2>
          </div>
          <p>
            Both detectors use an 11-inch Double-D coil. Its overlapping windings concentrate the response
            along the centre strip. Turn 90° and sweep again to check for a coin beside a nail.
          </p>
        </div>

        <div className={styles.comparison}>
          <div className={styles.models}>
            <span>Manuals (PDF)</span>
            {detectors.map(({ name, brand, model, setup, manual }) => (
              <div key={name}>
                <a
                  href={manual}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${name}, ${setup}. Open the manual (PDF, new tab)`}
                >
                  <span>
                    <span className={styles.brand}>{brand} </span>
                    {model}
                    <small>{setup}</small>
                  </span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
            ))}
          </div>

          {topics.map(({ title, summary, rows, pages, supplements }, index) => (
            <details key={title} open={index === 0}>
              <summary>
                <span>
                  <ChevronDown size={17} aria-hidden="true" />
                  {title}
                </span>
                {summary.map((value, i) => (
                  <span key={value}>
                    <span className="sr-only">{detectors[i].name} </span>
                    {value}
                  </span>
                ))}
              </summary>
              {/* Mobile grid styling can strip native table semantics in some browsers. */}
              <table role="table" aria-label={title}>
                <colgroup>
                  <col />
                  <col />
                  <col />
                </colgroup>
                <thead role="rowgroup" className="sr-only">
                  <tr role="row">
                    <th role="columnheader" scope="col">Feature</th>
                    {detectors.map(({ name }) => (
                      <th key={name} role="columnheader" scope="col">
                        {name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody role="rowgroup">
                  {rows.map(([feature, manticore, deus]) => (
                    <tr key={feature} role="row">
                      <th role="rowheader" scope="row">{feature}</th>
                      <td role="cell">{manticore}</td>
                      <td role="cell">{deus}</td>
                    </tr>
                  ))}
                  <tr role="row" className={styles.manuals}>
                    <th role="rowheader" scope="row">Manual pages (PDF)</th>
                    {detectors.map(({ name, manual }, i) => (
                      <td key={name} role="cell">
                        {pages[i].map((page) => (
                          <a
                            key={page}
                            href={`${manual}#page=${page.split("–")[0]}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${name} manual, ${page.includes("–") ? "pages" : "page"} ${page} (PDF, opens in a new tab)`}
                          >
                            {page}
                          </a>
                        ))}
                        {supplements?.[i] && <SourceLink source={supplements[i]} />}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </details>
          ))}
        </div>

        <div className={styles.sources}>
          <h3>Sources and scope</h3>
          <div>
            <p>
              We used Minelab’s manual 4901-0428-2 and XP’s 52-page English RC manual. Firmware and coil
              choice affect the available settings. Target IDs depend on the detector, soil and sweep angle.
            </p>
            <p>
              Manufacturer photos and assembly drawings guide the models. We estimated unlisted dimensions.
              The cutaways illustrate how the parts work together. Patent drawings show possible designs. The
              signal lab simulates responses without predicting detection depth or exact target IDs.
            </p>
            <div className={styles.references}>
              {sources.map(({ title, links }) => (
                <div key={title}>
                  <h4>{title}</h4>
                  <ul>
                    {links.map((source) => (
                      <li key={source[1]}>
                        <SourceLink source={source} />
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
