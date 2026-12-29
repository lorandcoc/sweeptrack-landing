"use client";

import { MoveHorizontal, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import styles from "./SignalLab.module.css";

const targets = {
  coin: {
    name: "Copper coin",
    strength: 1,
    pitch: 780,
    detail:
      "A flat coin gives currents a broad path to circulate. Turn it on edge and the same coin can give a weaker signal.",
  },
  ring: {
    name: "Gold ring",
    strength: 0.73,
    pitch: 465,
    detail:
      "A closed band lets current travel all the way around it. A break in the band can change its response.",
  },
  nail: {
    name: "Iron nail",
    strength: 0.55,
    pitch: 145,
    detail:
      "The field drives current through the iron and magnetizes it. Many detectors use a low tone for this type of response.",
  },
};

type Target = keyof typeof targets;
const depthMin = 5;
const depthMax = 30;

// A normalized teaching curve, independent of either detector’s firmware.
function response(x: number, depth: number, target: Target) {
  const peak = targets[target].strength / (1 + (depth - depthMin) / 18) ** 2.5;
  const spread = 0.23 + depth * 0.004;
  return peak * Math.exp(-0.5 * (x / spread) ** 2);
}

function ObjectArt({ target, id }: { target: Target; id: string }) {
  const metal =
    target === "coin"
      ? ["#713a1e", "#ffa665", "#fdd3a1", "#ae5225"]
      : target === "ring"
        ? ["#764513", "#f7ba43", "#fff4b6", "#bb710f"]
        : ["#694231", "#a38a78", "#f0d7b8", "#935234"];

  return (
    <g>
      <defs>
        <linearGradient id={id} x1="0" x2="95%" y1="0" y2="45%">
          <stop stopColor={metal[0]} />
          <stop offset=".18" stopColor={metal[1]} />
          <stop offset=".34" stopColor={metal[2]} />
          <stop offset=".69" stopColor={metal[3]} />
          <stop offset=".88" stopColor={metal[1]} />
          <stop offset="1" stopColor={metal[0]} />
        </linearGradient>
      </defs>
      {target === "coin" ? (
        <g transform="rotate(-10)">
          <path d="M-31 0a31 13 0 0 1 62 0v5a31 13 0 0 1-62 0Z" fill={`url(#${id})`} stroke="#80421e" />
          <path
            d="M-30 2v4m3-1v5m4-2v5m4-4v5m4-3v5m4-4v5m4-4v5m4-5v5m4-5v5m4-5v5m4-6v5m4-5v4m4-6v5m4-7v5m4-7v5m4-10v5"
            stroke="#542f1f"
            opacity=".8"
          />
          <ellipse rx="31" ry="13" fill={`url(#${id})`} stroke="#ffdda5" />
          <ellipse rx="27" ry="10" stroke="#8c421b" strokeWidth="2" fill="none" strokeDasharray="1 2" />
          <ellipse rx="23" ry="8" stroke="#ffddaa" fill="none" opacity=".7" />
          <path d="M-8 -3 1 -6h3l-5 10 5 1-1 1h-17l2-1 5-1 4-7Z" fill="#723510" />
          <path d="M-8 -4 1 -7h3l-5 10 5 1-1 1h-17l2-1 5-1 4-7Z" fill="#ffe2b4" />
        </g>
      ) : target === "ring" ? (
        <g transform="rotate(19)">
          <ellipse rx="24" ry="12" cy="2" fill="none" stroke="#7d4510" strokeWidth="9" />
          <ellipse rx="24" ry="12" fill="none" stroke={`url(#${id})`} strokeWidth="7" />
          <path d="M-27 0a27 15 0 0 1 54 0" fill="none" stroke="#fff1ba" />
          <path d="M-28 0c1 20 55 20 56 0v6c-2 22-54 21-56 0Z" fill={`url(#${id})`} stroke="#ffe199" />
        </g>
      ) : (
        <g transform="rotate(-18)">
          <path d="M-31 -5h47L36 0 17 4h-48Z" fill={`url(#${id})`} stroke="#483428" />
          <path d="M-31 0H35L17 4h-48Z" fill="#512816" opacity=".7" />
          <path d="M-31 -4h47l17 4M-23 -1h11M8 -2h4" fill="none" stroke="#eac8a2" />
          <ellipse cx="-29" rx="6" ry="13" fill="#5c3017" />
          <ellipse cx="-32" rx="6" ry="13" fill={`url(#${id})`} stroke="#b37c56" />
          <path d="M-33 -6l-2 6 3 5M-11 -3l3 4m9-2 4 2" fill="none" stroke="#793b21" strokeWidth="1.5" />
        </g>
      )}
    </g>
  );
}

function Soil({ id }: { id: string }) {
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-soil`} x2="0" y2="1">
          <stop stopColor="#38372a" />
          <stop offset=".22" stopColor="#2d3025" />
          <stop offset="1" stopColor="#19251e" />
        </linearGradient>
        <pattern
          id={`${id}-stone`}
          width="192"
          height="93"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(-7)"
        >
          <path
            d="M3 19l11-6 7 9-13 1ZM67 77q3-13 21-6l-6 6ZM117 32l11-4 13 4-15 6ZM158 80l6-6 3 9Z"
            fill="#151d17"
            stroke="#554e37"
          />
          <path
            d="M34 34l9 3-4 5ZM104 6l12 3-8 2ZM51 64l3 4-9 1ZM172 44l6 1-3 3Z"
            fill="#80704d"
            opacity=".42"
          />
          <path
            d="M7 68l36-5 10-7m-24 0 22-6 22 2m25 11 31 1 17-5 20-1M90 13l-9-3-25 1M154 24l23-7"
            stroke="#ada780"
            strokeOpacity=".15"
            fill="none"
          />
          <path
            d="M28 11h2m12 6h1m14 4h3m12 14h2m10-15h1m-47 34h1m-23-8h3m-12-9h2m78 7h3m5-15h2m15 17h1m29 7h3m31-23h1m4 26h3m-65 22h1m6 5h4m-93 2h3m95-15h2m20-31h2"
            stroke="#b0a078"
            strokeOpacity=".4"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </pattern>
        <pattern id={`${id}-grass`} width="133" height="35" patternUnits="userSpaceOnUse" y="115">
          <path d="M0 29l8-5 12 4 7-1 11 1 25-6 13 4 20-1 18 2 8-4 11 6v6H0Z" fill="#484c31" />
          <path
            d="M8 28 1 13l8 9 2-17 1 17 10-10-6 14m11 1-3-9 6 6 8-13-5 18m10-1 7-10-2 10m8-3-2-11 5 8 8-11-3 14m12 1-6-10 10 8 2-19 2 17 9-10-4 14m14 1 1-13 5 11 7-13-2 15m3-3 6-14v12l9-10-5 15"
            fill="#697448"
          />
          <path
            d="M0 30l8-3 10 2 18 1 25-4 14 2 21-1 15 2 14-2 8 3"
            fill="none"
            stroke="#b9bd7a"
            strokeOpacity=".75"
          />
        </pattern>
        <pattern id={`${id}-grid`} width="35" height="35" patternUnits="userSpaceOnUse" y="5">
          <path d="M35 0H0V35" stroke="#b3efcb" strokeOpacity=".13" strokeWidth="1" fill="none" />
        </pattern>
      </defs>
      <path d="M0 145H760V410H0Z" fill={`url(#${id}-soil)`} />
      <path
        d="M0 198q88-6 132 5t123 3q98-19 173 0t150 4q98-24 182-13v23l-67 3q-76 21-163 12t-216-1q-110 8-194-10L0 214Z"
        fill="#4a3c2a"
        opacity=".45"
      />
      <path d="M0 318q157 8 215-16 84-22 212 8t198-4l135-6V410H0Z" fill="#13211d" opacity=".75" />
      <path d="M0 145H760V410H0Z" fill={`url(#${id}-stone)`} />
      <path d="M0 115H760V150H0Z" fill={`url(#${id}-grass)`} />
      <path
        d="M93 146q-3 26 15 41t9 48m-15-56q4 13-21 25m36 8q5-21 18-21m505-45q2 23-22 37t-20 40m25-43q-1 19 18 24l8 19m-20-62-29 12m-348-29-3 20 13 26-6 10m-3-29-16 12m275-40q5 14-7 26t-4 20"
        fill="none"
        stroke="#a2854f"
        strokeOpacity=".48"
      />
      <path d="M0 0H760V410H0Z" fill={`url(#${id}-grid)`} />
    </g>
  );
}

function SearchHead({ id }: { id: string }) {
  // Field lines wrap around either side of the winding in this vertical slice.
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-shaft`}>
          <stop stopColor="#0d1112" />
          <stop offset=".25" stopColor="#60696b" />
          <stop offset=".4" stopColor="#303d3e" />
          <stop offset=".8" stopColor="#0b1012" />
          <stop offset="1" stopColor="#43514d" />
        </linearGradient>
        <linearGradient id={`${id}-rim`} x2="0" y2="1">
          <stop stopColor="#122222" />
          <stop offset=".3" stopColor="#546a65" />
          <stop offset=".44" stopColor="#263635" />
          <stop offset=".79" stopColor="#192627" />
          <stop offset="1" stopColor="#687875" />
        </linearGradient>
        <radialGradient id={`${id}-flux`}>
          <stop stopColor="#16f78a" stopOpacity=".22" />
          <stop offset="1" stopColor="#18e693" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cy="39" rx="277" ry="265" fill={`url(#${id}-flux)`} />
      {[1, -1].map((side) => (
        <g key={side} transform={`scale(${side} 1)`} fill="none" stroke="#62f3b1">
          {[32, 54, 80, 111, 148, 193, 252, 320].map((radius, i) => {
            const inner = Number((82 * (1 - i / 7.3) ** 1.15).toFixed(2));
            const outer = 106 + radius;
            const h = radius * 0.9;
            const d = `M${inner} 0C${inner} ${h} ${inner + radius * 0.28} ${h} ${outer * 0.61} ${h}S${outer} ${h * 0.52} ${outer} 0Q${outer} -100 ${outer * 0.52} -165Q${inner} -90 ${inner} 0`;
            return <path key={radius} d={d} strokeWidth="1.25" strokeOpacity={0.68 - i * 0.041} />;
          })}
        </g>
      ))}
      <g fill="#caeadd" opacity=".8">
        <path d="M-148 0l11-6v12ZM148 0l-11-6v12Z" />
      </g>
      <ellipse cy="8" rx="109" ry="22" fill="none" stroke="#070d0d" strokeWidth="15" />
      <ellipse rx="109" ry="22" fill="none" stroke={`url(#${id}-rim)`} strokeWidth="15" />
      <ellipse rx="116" ry="29" fill="none" stroke="#9eaaa5" strokeWidth="1.2" />
      <path d="M-103 -1H103M-18 -21 19 23" stroke="#080f10" strokeWidth="17" />
      <path d="M-103 -6H103M-18 -21 19 20" stroke="#415454" strokeWidth="12" />
      <path d="M-99 -10h200M-14 -20l36 36" stroke="#91aaa1" fill="none" />
      <path d="M-112 5q20 23 112 24t112-24" stroke="#07110f" strokeWidth="3" fill="none" />
      <path d="M-95 13l9 4m-4-1 6 3M85 17l8-4" stroke="#a2c2b9" strokeWidth="3" />
      <path d="M-31 -6l6-19q7-14 16-2l14 20Z" fill="#060d0e" stroke="#93a49c" />
      <g transform="translate(-6 -21) rotate(34)">
        <rect x="-11" y="-173" width="22" height="174" rx="3" fill={`url(#${id}-shaft)`} stroke="#87948e" />
        <path d="M-10 -65h19m-19 6h19m-19 5h19" stroke="#0a1617" strokeWidth="3" />
        <path d="M-14 -41h28l1 12-4 18 2 15h-26l2-15-4-18Z" fill={`url(#${id}-shaft)`} stroke="#101c1b" />
        <path d="M-13 -40h26m-26 6h26" stroke="#87aa9f" />
      </g>
      <path d="M-16 3l7-21q6-15 17-3L26 2Z" fill={`url(#${id}-rim)`} stroke="#81908b" />
      <circle cx="2" cy="-13" r="8" fill="#0b1012" stroke="#808a84" />
      <path d="M-3 -14l4-4 5 2 1 5-4 3-5-2Z" fill="#55635d" />
      <path d="M-12 21h25" stroke="#80efac" strokeWidth="2" />
    </g>
  );
}

function BuriedObject({ id, target }: { id: string; target: Target }) {
  return (
    <g>
      <defs>
        <radialGradient id={`${id}-copper`}>
          <stop stopColor="#ff8d43" stopOpacity=".62" />
          <stop offset="1" stopColor="#ff8231" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g className={styles.returnField} fill="none" stroke="#ff9e55" strokeWidth="1.6">
        <ellipse rx="129" ry="100" fill={`url(#${id}-copper)`} stroke="none" />
        {[1, -1].map((side) => (
          <g key={side} transform={`scale(${side} 1)`}>
            <path d="M16 0c0-49 42-49 42 0s-42 49-42 0Z" opacity=".95" />
            <path d="M9 0c0-86 81-86 81 0S9 86 9 0Z" opacity=".72" />
            <path d="M4 0c0-137 131-137 131 0S4 137 4 0Z" opacity=".55" />
            <path d="M1 0c0-213 187-213 187 0S1 213 1 0Z" opacity=".3" />
          </g>
        ))}
      </g>
      <ObjectArt target={target} id={`${id}-object`} />
      <g
        className={styles.returnField}
        fill="none"
        stroke="#ffd394"
        strokeDasharray="9 7"
        transform="rotate(-9)"
      >
        <ellipse rx="42" ry="22" strokeWidth="2" />
        <ellipse rx="50" ry="26" opacity=".58" />
      </g>
    </g>
  );
}

function playReturn(audio: AudioContext, target: Target, depth: number) {
  // Avoid queuing tones during an interruption and replaying them all on resume.
  if (audio.state !== "running") return;
  const oscillator = audio.createOscillator();
  const envelope = audio.createGain();
  const now = audio.currentTime;
  oscillator.type = target === "nail" ? "triangle" : "sine";
  oscillator.frequency.value = targets[target].pitch;
  envelope.gain.setValueAtTime(0, now);
  envelope.gain.linearRampToValueAtTime(0.13 * Math.sqrt(response(0, depth, target)), now + 0.025);
  envelope.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);
  oscillator.connect(envelope).connect(audio.destination);
  oscillator.start(now);
  oscillator.stop(now + 0.25);
}

function distanceLabel(x: number) {
  return Math.abs(x) < 0.02
    ? "Over the target"
    : `${Math.round(Math.abs(x) * 100)}% to the ${x < 0 ? "left" : "right"} of the target`;
}

function useSweep(target: Target, depth: number) {
  const field = useRef<HTMLDivElement>(null);
  const position = useRef<HTMLInputElement>(null);
  const head = useRef<SVGGElement>(null);
  const probe = useRef<SVGGElement>(null);
  const reading = useRef<HTMLSpanElement>(null);
  const lastX = useRef(0);
  const direction = useRef(1);
  const audio = useRef<AudioContext | null>(null);
  const armed = useRef(false);
  const [sound, setSound] = useState<"on" | "off" | "unavailable">("off");
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);

  const releaseAudio = useCallback(() => {
    const context = audio.current;
    audio.current = null;
    if (context && context.state !== "closed") void context.close().catch(() => {});
  }, []);

  // Keep the coil, the cursor on the trace and the tone in sync without
  // re-rendering the whole SVG or triggering React layout work every frame.
  const draw = useCallback(
    (x: number) => {
      const strength = response(x, depth, target);
      head.current?.setAttribute("transform", `translate(${380 + 230 * x} 94)`);
      probe.current?.setAttribute("transform", `translate(${150 + 143 * x} ${87 - 79 * strength})`);
      field.current?.style.setProperty("--echo", String(Math.min(1, Math.sqrt(strength) * 1.65)));
      const level = Math.round(strength * 100) + "%";
      if (reading.current && reading.current.textContent !== level) reading.current.textContent = level;
      if (position.current) {
        position.current.value = String(Math.round(x * 100));
        position.current.setAttribute("aria-valuetext", `${distanceLabel(x)}, ${level} signal`);
      }
      if (armed.current && (Math.abs(x) < 0.05 || x * lastX.current < 0)) {
        if (sound === "on" && audio.current) playReturn(audio.current, target, depth);
        armed.current = false;
      }
      if (Math.abs(x) > 0.21) armed.current = true;
      lastX.current = x;
    },
    [target, depth, sound],
  );

  useEffect(() => {
    const scene = field.current;
    if (!scene) return;
    let inView = false;
    const updateVisibility = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      updateVisibility();
    });
    observer.observe(scene);
    document.addEventListener("visibilitychange", updateVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", updateVisibility);
      releaseAudio();
    };
  }, [releaseAudio]);

  useEffect(() => {
    draw(lastX.current);
    if (!playing || !visible) return;
    let frame = 0;
    let previous = 0;
    let phase = Math.asin(lastX.current);
    if (direction.current < 0) phase = Math.PI - phase;

    function tick(time: number) {
      if (previous > 0) phase += (Math.min(50, time - previous) * Math.PI) / 2800;
      previous = time;
      direction.current = Math.sign(Math.cos(phase));
      draw(Math.sin(phase));
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [draw, playing, visible]);

  async function toggleSound() {
    if (audio.current) {
      releaseAudio();
      setSound("off");
      return;
    }
    let context: AudioContext | undefined;
    try {
      context = new AudioContext();
      audio.current = context;
      if (context.state !== "running") await context.resume();
      if (audio.current !== context) return;
      if (context.state !== "running") {
        releaseAudio();
        setSound("unavailable");
        return;
      }
      playReturn(context, target, depth);
      setSound("on");
    } catch {
      if (context && audio.current !== context) return;
      releaseAudio();
      setSound("unavailable");
    }
  }

  function preview(next: Target) {
    if (sound === "on" && audio.current && !playing && Math.abs(lastX.current) < 0.1) {
      playReturn(audio.current, next, depth);
    }
  }

  return {
    field,
    position,
    head,
    probe,
    reading,
    draw,
    playing,
    setPlaying,
    sound,
    toggleSound,
    visible,
    preview,
  };
}

export default function SignalLab() {
  const id = useId();
  const [target, setTarget] = useState<Target>("coin");
  const [depth, setDepth] = useState(14);
  const {
    field,
    position,
    head,
    probe,
    reading,
    draw,
    playing,
    setPlaying,
    sound,
    toggleSound,
    visible,
    preview,
  } = useSweep(target, depth);
  const peak = response(0, depth, target);
  const graph = Array.from({ length: 101 }, (_, i) => {
    const x = i / 50 - 1;
    return `${(150 + 143 * x).toFixed(2)} ${(87 - 79 * response(x, depth, target)).toFixed(2)}`;
  }).join("L");

  return (
    <section id="signal" className={styles.lab} aria-labelledby={`${id}-heading`}>
      <div className={styles.intro}>
        <div>
          <p className={styles.kicker}>02 / Signal lab</p>
          <h2 id={`${id}-heading`}>From field to signal</h2>
        </div>
        <p>
          Drag the coil or press Sweep. Bury the target deeper to see how the response changes.
        </p>
      </div>
      <div className={styles.panel}>
        <div className={styles.instrument}>
          <div className={styles.scene} ref={field} data-active={playing && visible}>
            <svg viewBox="0 0 760 410" preserveAspectRatio="none" aria-hidden="true">
              <Soil id={id} />
              <g ref={head} transform="translate(380 94)">
                <SearchHead id={id} />
              </g>
              <g transform={`translate(380 ${145 + depth * 7})`}>
                <BuriedObject id={id} target={target} />
              </g>
              <path
                d="M66 145V355m-8 0h8m-8-70h8m-8-70h8m-8-70h8M66 180h-4m4 70h-4m4 70h-4"
                stroke="#e2ece4"
                strokeOpacity=".6"
                fill="none"
              />
              <path d={`M60 ${145 + depth * 7}h12`} stroke="#ffae62" strokeWidth="3" />
            </svg>
            <div className={styles.scale} aria-hidden="true">
              {[0, 10, 20, 30].map((level) => (
                <span key={level}>{level}</span>
              ))}
            </div>
            <div className={styles.legend} aria-hidden="true">
              <span>Coil field</span>
              <span>Target field</span>
            </div>
            <input
              ref={position}
              type="range"
              min={-100}
              max={100}
              defaultValue={0}
              aria-label="Sweep position"
              aria-valuetext="Over the target"
              onFocus={() => setPlaying(false)}
              onPointerDown={() => setPlaying(false)}
              onChange={(event) => {
                setPlaying(false);
                draw(event.currentTarget.valueAsNumber / 100);
              }}
            />
          </div>
          <div className={styles.transport}>
            <button type="button" onClick={() => setPlaying(!playing)}>
              {playing ? <Pause size={15} fill="currentColor" /> : <Play size={15} fill="currentColor" />}
              {playing ? "Pause" : "Sweep"}
            </button>
            <span>
              <MoveHorizontal size={17} />
              Drag the coil
            </span>
            <button
              type="button"
              disabled={sound === "unavailable"}
              aria-pressed={sound === "on"}
              onClick={toggleSound}
            >
              {sound === "on" ? <Volume2 size={17} /> : <VolumeX size={17} />}
              Sound {sound}
            </button>
          </div>
        </div>
        <div className={styles.settings}>
          <fieldset>
            <legend>Buried target</legend>
            <div className={styles.targets}>
              {(Object.keys(targets) as Target[]).map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => {
                    setTarget(value);
                    preview(value);
                  }}
                  aria-pressed={target === value}
                >
                  <svg viewBox="-42 -26 84 52" aria-hidden="true">
                    <ObjectArt target={value} id={`${id}-swatch-${value}`} />
                  </svg>
                  {targets[value].name}
                </button>
              ))}
            </div>
          </fieldset>
          <div className={styles.depth}>
            <label htmlFor={`${id}-depth`}>
              Burial depth <strong aria-hidden="true">{depth} cm</strong>
            </label>
            <input
              id={`${id}-depth`}
              type="range"
              min={depthMin}
              max={depthMax}
              value={depth}
              aria-valuetext={`${depth} centimetres`}
              style={{ backgroundSize: `${(100 * (depth - depthMin)) / (depthMax - depthMin)}% 100%` }}
              onChange={(event) => setDepth(event.target.valueAsNumber)}
            />
          </div>
          <div className={styles.signal}>
            <p>
              Relative signal <span ref={reading}>{Math.round(peak * 100) + "%"}</span>
            </p>
            <svg
              viewBox="0 0 300 96"
              preserveAspectRatio="none"
              role="img"
              aria-label={`Signal peaks at ${Math.round(peak * 100)}% when the coil is directly over the ${targets[target].name.toLowerCase()}.`}
            >
              <path
                d="M7 8h286M7 34h286M7 60h286M7 87h286M7 8v79m71.5 0V8M150 8v79m71.5 0V8M293 8v79"
                stroke="#d3dcdb"
                strokeDasharray="2 4"
                fill="none"
              />
              <path d={`M7 87L${graph}L293 87Z`} fill="#019b49" fillOpacity=".1" />
              <path d={`M${graph}`} stroke="var(--accent)" strokeWidth="2" fill="none" />
              <g ref={probe} transform={`translate(150 ${87 - 79 * peak})`}>
                <path d="M0 -90V90" stroke="var(--accent)" opacity=".55" />
                <circle r="5.5" fill="var(--accent)" stroke="white" strokeWidth="2" />
              </g>
            </svg>
            <p aria-live="polite">{targets[target].detail}</p>
          </div>
        </div>
      </div>
      <p className={styles.caption}>
        The enlarged targets, field lines and tones illustrate induction. The percentages come from a teaching
        model. Neither detector reports these values. Actual readings depend on the target, soil and settings.
      </p>
      <ol className={styles.steps}>
        <li>
          <h3>Transmit</h3>
          <p>
            Alternating current in a winding inside the coil creates the changing magnetic field shown in
            green.
          </p>
        </li>
        <li>
          <h3>Induce</h3>
          <p>
            That field drives loops of electric current through buried metal. These eddy currents create a
            second field, shown in orange.
          </p>
        </li>
        <li>
          <h3>Receive</h3>
          <p>
            The second field induces a tiny voltage in the receive winding. Its strength and timing help the
            detector estimate a target ID.
          </p>
        </li>
      </ol>
    </section>
  );
}
