"use client";

import Image from "next/image";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUpRight,
  Ruler,
  ArrowRight,
  Box,
  Camera,
  Check,
  ChevronLeft,
  ChevronRight,
  ChevronsDownUp,
  CircleHelp,
  Expand,
  Hand,
  Layers,
  Maximize,
  Minimize,
  Minus,
  Pause,
  Plus,
  Puzzle,
  Rotate3D,
  RotateCcw,
  Scan,
  Tags,
  X,
} from "lucide-react";
import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import {
  layerInfo,
  layers,
  models,
  modes,
  order,
  partInfo,
  travel,
  pieces,
  type Focus,
  type Layer,
  type Mode,
  type Model,
  type Piece,
  type View,
} from "./parts";
import type { Viewer } from "./viewer";
import PartnerGraphic from "./PartnerGraphic";
import s from "./Explorer.module.css";

const options = {
  assembled: ["Assembled", Box],
  collapsed: ["Collapsed", ChevronsDownUp],
  exploded: ["Exploded", Layers],
  build: ["Build it", Puzzle],
} as const;
const initial: View = { model: "manticore", mode: "assembled", focus: null, fitted: [] };
const positions = ["coil", "mid", "pod", "cuff", "grip", "lower"] as const;
const file = (model: Model, view: string) => "/detectors/" + model + "-" + view + ".webp";

function shuffled<T>(items: readonly T[]) {
  const values = [...items];
  for (let i = values.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [values[i], values[j]] = [values[j], values[i]];
  }
  return values;
}

type Round = { queue: Piece[]; numbers: Piece[]; fitted: Piece[]; mistakes: number };
export default function Explorer() {
  const [view, setView] = useState(initial);
  const { model, mode, focus, fitted, layer } = view;
  const [status, setStatus] = useState<"loading" | "ready" | "still">("loading");
  const [revision, retry] = useState(0);
  const [labels, setLabels] = useState(true);
  const [turntable, spin] = useState(false);
  const [full, setFull] = useState(false);
  const [clean, setClean] = useState(false);
  const rounds = useRef<Partial<Record<Model, Round>>>({});
  const fullscreenButton = useRef<HTMLButtonElement>(null);
  const drag = useRef<{ id: number; preview: HTMLImageElement; over: HTMLElement | null } | null>(null);
  const [queue, setQueue] = useState([...pieces]);
  const [numbers, setNumbers] = useState([...pieces]);
  const [wrong, setWrong] = useState<Piece | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [hint, setHint] = useState(false);
  const [help, setHelp] = useState(false);
  const latest = useRef(view);
  const canvas = useRef<HTMLCanvasElement>(null);
  const markers = useRef<HTMLDivElement>(null);
  const engine = useRef<Viewer | null>(null);
  const helpBox = useRef<HTMLDialogElement>(null);
  const info = partInfo(model);
  const machine = models[model];
  const measurable = !focus && (mode === "assembled" || mode === "collapsed");
  const measure = measurable && !!view.dimensioned && status === "ready";
  const cm = (mode === "collapsed" ? travel[model].packed : travel[model].length) / 10;
  const section = useRef<HTMLElement>(null);
  const detailCard = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (detailCard.current) detailCard.current.scrollTop = 0;
  }, [focus, layer, model]);
  const activeLayer = layers.find(([id]) => id === layer);
  const building = mode === "build";
  const complete = building && fitted.length === pieces.length;
  const asking = queue[fitted.length];
  const still = status === "still";
  const active = status === "ready";
  const base = focus ?? (building ? "assembled" : mode);
  const index = focus ? order.indexOf(focus) : -1;

  useEffect(
    () => () => {
      drag.current?.preview.remove();
      drag.current?.over?.removeAttribute("data-over");
      drag.current = null;
    },
    [model, mode, asking],
  );
  useEffect(() => {
    if (building) rounds.current[model] = { queue, numbers, fitted, mistakes };
  }, [building, model, queue, numbers, fitted, mistakes]);

  useEffect(() => {
    let cancelled = false;
    import("./viewer")
      .then(({ createViewer }) => {
        if (cancelled || !canvas.current || !markers.current) return;
        engine.current = createViewer(canvas.current, markers.current, latest.current, {
          inspect: (part) => {
            setView((old) => ({ ...old, focus: part, layer: undefined, dimensioned: false }));
            spin(false);
          },
          layer: (id) => setView((old) => ({ ...old, layer: old.layer === id ? undefined : id })),
          ready: () => setStatus("ready"),
          stopSpin: () => spin(false),
          error: () => {
            setStatus("still");
            setClean(false);
            spin(false);
            setView((prev) => ({ ...prev, dimensioned: false }));
          },
        });
        // A retry or a deep link can select XP before WebGL has finished loading.
        engine.current.update(latest.current);
      })
      .catch(() => {
        if (!cancelled) setStatus("still");
      });
    return () => {
      cancelled = true;
      engine.current?.destroy();
      engine.current = null;
    };
  }, [revision]);

  useEffect(() => {
    latest.current = view;
    engine.current?.update(view);
  }, [view]);
  useEffect(() => {
    engine.current?.spin(turntable && !help);
  }, [turntable, help]);

  useEffect(() => {
    if (!still) return;
    engine.current?.destroy();
    engine.current = null;
  }, [still]);
  useEffect(() => {
    engine.current?.redraw();
  }, [labels, clean, status]);
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const model = params.get("model");
    const mode = modes.find((m) => m === params.get("view"));
    const focus = order.find((p) => p === params.get("part"));
    const dimensioned = params.get("measure") === "1" && !focus && mode !== "exploded" && mode !== "build";
    if (model === "deus" || mode || focus || dimensioned) {
      const id = requestAnimationFrame(() => {
        if (mode === "build") {
          setQueue(shuffled(pieces));
          setNumbers(shuffled(pieces));
        }
        setView({
          dimensioned,
          model: model === "deus" ? "deus" : "manticore",
          mode: mode ?? "assembled",
          focus: mode === "build" ? null : (focus ?? null),
          fitted: [],
        });
      });
      return () => cancelAnimationFrame(id);
    }
  }, []);
  useEffect(() => {
    if (!help) return;
    helpBox.current?.showModal();
  }, [help]);
  useEffect(() => {
    if (!full) return;
    const before = document.documentElement.style.overflow;
    const element = section.current;
    const button = fullscreenButton.current;
    const onFullscreenChange = () => {
      if (document.fullscreenElement !== element) {
        setClean(false);
        setFull(false);
      }
    };
    document.addEventListener("fullscreenchange", onFullscreenChange);
    // Keep keyboard focus in the enlarged viewer, and restore pre-existing inert states.
    const muted: HTMLElement[] = [];
    for (let node = section.current; node && node !== document.body; node = node.parentElement) {
      for (const sibling of Array.from(node.parentElement?.children ?? [])) {
        if (sibling instanceof HTMLElement && sibling !== node && !sibling.inert) {
          muted.push(sibling);
          sibling.inert = true;
        }
      }
    }
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("fullscreenchange", onFullscreenChange);
      document.documentElement.style.overflow = before;
      if (button?.isConnected) button.focus({ preventScroll: true });
      muted.forEach((el) => {
        el.inert = false;
      });
    };
  }, [full]);
  useEffect(() => {
    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape" || help) return;
      if (
        !full &&
        document.activeElement !== document.body &&
        !section.current?.contains(document.activeElement)
      )
        return;
      if (clean) setClean(false);
      else if (measure) setView((old) => ({ ...old, dimensioned: false }));
      else if (focus) {
        setView((old) => ({ ...old, focus: null, layer: undefined }));
        spin(false);
      } else if (full) {
        setFull(false);
        if (document.fullscreenElement === section.current) void document.exitFullscreen().catch(() => {});
      } else if (building) setView((old) => ({ ...old, mode: "assembled", fitted: [] }));
    }
    window.addEventListener("keydown", escape);
    return () => window.removeEventListener("keydown", escape);
  }, [help, focus, full, clean, building, measure]);

  function change(mode: Mode, next = model) {
    spin(false);
    setWrong(null);
    setHint(false);
    if (next !== model && !still) setStatus("loading");
    const resume = mode === "build" && (!building || next !== model) ? rounds.current[next] : undefined;
    if (mode === "build") {
      setMistakes(resume?.mistakes ?? 0);
      setNumbers(resume?.numbers ?? shuffled(pieces));
      setQueue(resume?.queue ?? shuffled(pieces));
    }
    const retain = next !== model && mode !== "build";
    setView({
      mode,
      model: next,
      focus: retain ? focus : null,
      layer: retain ? layer : undefined,
      dimensioned: !!view.dimensioned && (mode === "collapsed" || mode === "assembled"),
      fitted: resume?.fitted ?? [],
    });
  }
  function inspect(part: Focus | null) {
    spin(false);
    if (part === "inside") setLabels(true);
    setView({ ...view, focus: part, layer: undefined, dimensioned: false });
  }
  function place(p: Piece) {
    if (!asking || fitted.includes(p)) return;
    spin(false);
    if (p === asking) {
      setView({ ...view, fitted: [...fitted, p] });
      setHint(false);
      setWrong(null);
    } else {
      setHint(false);
      setMistakes((x) => x + 1);
      setWrong(p);
    }
  }
  function toggleFull() {
    const element = section.current;
    if (!element) return;
    setClean(false);
    setFull(!full);
    if (full) {
      if (document.fullscreenElement === element) void document.exitFullscreen().catch(() => {});
    } else if (document.fullscreenEnabled && element.requestFullscreen) {
      // The fixed, viewport-sized layout also works in embedded browsers
      // and phones where element fullscreen is unavailable or refused.
      void element.requestFullscreen().catch(() => {});
    }
  }

  // Pointer capture keeps a dragged part under a finger as it leaves the
  // tray. A tap on any numbered target remains a complete alternative.
  function movePiece(event: ReactPointerEvent<HTMLImageElement>) {
    const activeDrag = drag.current;
    if (!activeDrag || event.pointerId !== activeDrag.id) return;
    activeDrag.preview.style.transform = "translate3d(" + event.clientX + "px," + event.clientY + "px,0)";
    const target = document
      .elementFromPoint(event.clientX, event.clientY)
      ?.closest<HTMLElement>("button[data-point]");
    if (target !== activeDrag.over) {
      activeDrag.over?.removeAttribute("data-over");
      activeDrag.over = target && markers.current?.contains(target) ? target : null;
      activeDrag.over?.setAttribute("data-over", "true");
    }
  }
  function finishPiece(event: ReactPointerEvent<HTMLImageElement>) {
    if (drag.current?.id !== event.pointerId) return;
    if (event.type === "pointerup") movePiece(event);
    const target = drag.current.over;
    drag.current.preview.remove();
    drag.current = null;
    target?.removeAttribute("data-over");
    event.currentTarget.removeAttribute("data-dragging");
    const id = target?.dataset.point as Piece | undefined;
    if (event.type === "pointerup" && id && pieces.includes(id)) place(id);
  }

  const viewer = (
    <section
      id="anatomy"
      ref={section}
      data-measure={measure}
      aria-label="Interactive detector anatomy"
      className={s.shell}
      data-full={full}
      data-clean={clean}
      data-focus={!!focus}
      data-build={building}
      data-still={still}
    >
      <div className={s.grid} />
      <div className={s.limit}>
        <div className={s.top}>
          <div className={s.heading}>
            <p className={s.eyebrow}>01 / Detector anatomy</p>
            <h1>How a metal detector works</h1>
          </div>
          <div className={s.selector} role="group" aria-label="Choose detector">
            {(["manticore", "deus"] as const).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => {
                  if (key !== model) change(mode, key);
                }}
                aria-pressed={model === key}
              >
                <Image unoptimized src={file(key, "pod")} alt="" width={40} height={46} />
                <span>{models[key].name}</span>
              </button>
            ))}
          </div>
          <div className={s.reference}>
            <span>
              {mode === "exploded"
                ? "Parts diagram · for illustration"
                : machine.coil + " · " + machine.system}
            </span>
            {measurable && !still && (
              <button
                type="button"
                disabled={!active}
                onClick={() => {
                  spin(false);
                  setView({ ...view, dimensioned: !measure });
                }}
              >
                {measure ? <Box /> : <Ruler />}
                {measure ? "3D view" : "Dimensions"}
              </button>
            )}
            <a
              href={machine.manual + "#page=" + (measure ? machine.sizes : machine.drawing)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={machine.name + " manual (PDF, opens in a new tab)"}
            >
              Manual <ArrowUpRight />
            </a>
          </div>
        </div>
        <div className={s.stage}>
          <div className={s.space} data-status={status}>
            {!active && (
              <Image
                key={base + model}
                className={s.poster}
                src={file(model, base)}
                fill
                unoptimized
                loading="eager"
                alt={models[model].name + " · " + (focus ? info[focus].name : base)}
              />
            )}
            <canvas
              ref={canvas}
              key={revision}
              tabIndex={active && !measure ? 0 : -1}
              className={s.canvas}
              onClick={() => {
                if (clean && !engine.current?.wasDragged()) setClean(false);
              }}
              aria-label={
                measure
                  ? machine.name + " side view"
                  : models[model].name +
                    " 3D model. Drag or use arrow keys to rotate. Plus and minus zoom. Home resets the view."
              }
            />
            <div
              className={s.marks}
              ref={markers}
              hidden={!active || clean || (!measure && !building && !labels)}
            >
              {measure ? (
                <div data-line="" className={s.dimension}>
                  <span>
                    {cm} cm · {model === "deus" ? "stem only" : "detector"}
                  </span>
                </div>
              ) : building ? (
                pieces.map((p) =>
                  fitted.includes(p) ? null : (
                    <button
                      key={p}
                      data-point={p}
                      type="button"
                      aria-label={"Fit at position " + (numbers.indexOf(p) + 1)}
                      data-wrong={wrong === p}
                      onClick={() => place(p)}
                      className={s.socket}
                    >
                      <svg aria-hidden="true" width="1" height="1">
                        <path />
                      </svg>
                      <span>{numbers.indexOf(p) + 1}</span>
                    </button>
                  ),
                )
              ) : (
                (focus === "inside"
                  ? layers
                  : focus
                    ? []
                    : positions
                        .filter((id) => id !== "lower" || mode === "exploded")
                        .map(
                          (id) =>
                            [
                              id,
                              id === "pod" && model === "deus" && mode === "collapsed"
                                ? "Remote unclipped"
                                : info[id].name,
                            ] as const,
                        )
                ).map(([id, name]) => {
                  const label = (
                    <>
                      <svg width="1" height="1" aria-hidden="true">
                        <path />
                      </svg>
                      <span className={s.pin} />
                      <span data-caption="" className={s.caption}>
                        {name}
                      </span>
                    </>
                  );
                  return focus === "inside" ? (
                    <button
                      key={id}
                      className={s.marker}
                      data-point={id}
                      aria-pressed={id === layer}
                      aria-label={"Inspect " + name}
                      onClick={() => setView({ ...view, layer: layer === id ? undefined : (id as Layer) })}
                    >
                      {label}
                    </button>
                  ) : (
                    <button
                      key={id}
                      aria-label={"Inspect " + name}
                      className={s.marker}
                      data-point={id}
                      onClick={() => inspect(id as Piece)}
                    >
                      {label}
                    </button>
                  );
                })
              )}
            </div>
            {still && (
              <div className={s.fallback} aria-live="polite">
                <p>
                  Still views ·{" "}
                  <button
                    onClick={() => {
                      setStatus("loading");
                      retry((x) => x + 1);
                    }}
                  >
                    Retry 3D
                  </button>
                </p>
                {!focus &&
                  !building &&
                  pieces.map((p) => (
                    <button key={p} onClick={() => inspect(p)}>
                      {info[p].name}
                    </button>
                  ))}
              </div>
            )}
            {status === "loading" && (
              <span className={s.loading} role="status">
                Loading 3D…
              </span>
            )}
          </div>

          {focus && (
            <aside className={s.detail} aria-live="polite">
              <div className={s.detailHead}>
                <span>
                  Part {index + 1} / {order.length}
                </span>
                <button className={s.icon} onClick={() => inspect(null)} aria-label="Close part">
                  <X />
                </button>
              </div>
              <div className={s.detailBody} ref={detailCard}>
                <h2>{activeLayer ? activeLayer[1] : info[focus].name}</h2>
                <p className={s.spec}>{info[focus].spec}</p>
                <p>{layer ? layerInfo(model)[layer] : info[focus].text}</p>
                {layer && (
                  <button className={s.inside} onClick={() => setView({ ...view, layer: undefined })}>
                    Show all layers <Layers />
                  </button>
                )}
                {focus === "inside" && !layer && <p className={s.note}>{info[focus].hint}</p>}
                {focus === "inside" && (still || !labels) && (
                  <div className={s.answers}>
                    {layers.map(([id, name]) => (
                      <button
                        type="button"
                        key={id}
                        aria-pressed={layer === id}
                        onClick={() => setView({ ...view, layer: layer === id ? undefined : id })}
                      >
                        {name}
                      </button>
                    ))}
                  </div>
                )}
                {focus === "coil" && (
                  <button className={s.inside} onClick={() => inspect("inside")}>
                    Inside the coil <ArrowRight />
                  </button>
                )}
              </div>
              <div className={s.steps}>
                <button onClick={() => inspect(order[(index + order.length - 1) % order.length])}>
                  <ChevronLeft /> Previous
                </button>
                <button onClick={() => inspect(order[(index + 1) % order.length])}>
                  Next <ChevronRight />
                </button>
              </div>
            </aside>
          )}

          {building && (
            <aside className={s.game} aria-live="polite">
              <div className={s.progress}>
                <span>Assembly challenge</span>
                <strong>{fitted.length} / 6</strong>
              </div>
              <div className={s.ticks}>
                {pieces.map((p, i) => (
                  <i key={p} data-on={i < fitted.length} />
                ))}
              </div>
              {complete ? (
                <>
                  <h2>
                    <Check /> Detector built
                  </h2>
                  <p>
                    {mistakes === 0
                      ? "Every piece in the right place on your first try."
                      : "You fitted every piece with " +
                        mistakes +
                        " extra " +
                        (mistakes === 1 ? "try." : "tries.")}
                  </p>
                  <button className={s.inside} onClick={() => change("build")}>
                    <RotateCcw /> Play again
                  </button>
                </>
              ) : (
                <>
                  <div className={s.challenge}>
                    <Image
                      key={model + asking}
                      unoptimized
                      src={file(model, asking)}
                      width={140}
                      height={110}
                      alt=""
                      draggable={false}
                      onPointerDown={(e) => {
                        if (e.button !== 0 || !e.isPrimary || !active) return;
                        spin(false);
                        const preview = e.currentTarget.cloneNode() as HTMLImageElement;
                        preview.className = s.dragPreview;
                        section.current?.appendChild(preview);
                        e.currentTarget.setPointerCapture(e.pointerId);
                        e.currentTarget.setAttribute("data-dragging", "true");
                        drag.current = { id: e.pointerId, preview, over: null };
                        movePiece(e);
                      }}
                      onPointerMove={movePiece}
                      onPointerUp={finishPiece}
                      onPointerCancel={finishPiece}
                      onLostPointerCapture={finishPiece}
                    />
                    <div>
                      <h2>{info[asking].name}</h2>
                      <p>{still ? "Choose its location." : "Tap a number or drag this part into place."}</p>
                    </div>
                  </div>
                  {still && (
                    <div className={s.answers}>
                      {numbers
                        .filter((p) => !fitted.includes(p))
                        .map((p) => (
                          <button key={p} onClick={() => place(p)}>
                            {
                              {
                                coil: "At ground level",
                                lower: "At the pivot",
                                mid: "Between the tubes",
                                grip: "Below the screen",
                                pod: "Above the hand",
                                cuff: "Near the elbow",
                              }[p]
                            }
                          </button>
                        ))}
                    </div>
                  )}
                  <p className={s.feedback} data-error={!!wrong}>
                    {wrong
                      ? "That’s the " + info[wrong].name.toLowerCase() + ". Try another spot."
                      : hint
                        ? info[asking].hint
                        : fitted.length
                          ? info[fitted[fitted.length - 1]].name + " fitted."
                          : ""}
                  </p>
                  <div className={s.steps}>
                    <button
                      onClick={() => {
                        setWrong(null);
                        setHint(!hint);
                      }}
                    >
                      <CircleHelp /> {hint ? "Hide hint" : "Hint"}
                    </button>
                    <button onClick={() => change("build")}>
                      <RotateCcw /> Restart
                    </button>
                  </div>
                </>
              )}
            </aside>
          )}
        </div>

        <div className={s.tools}>
          {(active || full || still) && (
            <>
              {!measure && active && (
                <div className={s.group}>
                  <button aria-label="Zoom in" title="Zoom in" onClick={() => engine.current?.magnify(1.25)}>
                    <Plus />
                  </button>
                  <button aria-label="Zoom out" title="Zoom out" onClick={() => engine.current?.magnify(0.8)}>
                    <Minus />
                  </button>
                  <button aria-label="Reset view" title="Reset view" onClick={() => engine.current?.home()}>
                    <RotateCcw />
                  </button>
                </div>
              )}
              <div className={s.group}>
                {active && !measure && !building && (!focus || focus === "inside") && (
                  <button
                    aria-label="Show labels"
                    title={labels ? "Hide labels" : "Show labels"}
                    aria-pressed={labels}
                    onClick={() => {
                      setLabels(!labels);
                      if (layer) setView({ ...view, layer: undefined });
                    }}
                  >
                    <Tags />
                  </button>
                )}
                {!measure && active && (
                  <button
                    aria-label={turntable ? "Pause rotation" : "Auto rotate"}
                    title={turntable ? "Pause rotation" : "Auto rotate"}
                    aria-pressed={turntable}
                    onClick={() => spin(!turntable)}
                  >
                    {turntable ? <Pause /> : <Rotate3D />}
                  </button>
                )}
                {full && active && !measure && (
                  <button
                    aria-label="Save transparent PNG"
                    title="Save the entire model as a transparent PNG"
                    onClick={() => engine.current?.save()}
                  >
                    <Camera />
                  </button>
                )}
                <button
                  ref={fullscreenButton}
                  aria-label={full ? "Exit full screen" : "Full screen"}
                  title={full ? "Exit full screen" : "Full screen"}
                  onClick={toggleFull}
                >
                  {full ? <Minimize /> : <Maximize />}
                </button>
              </div>
            </>
          )}
        </div>

        <div className={s.base}>
          <div className={s.gesture}>
            <button onClick={() => setHelp(true)}>
              {measure ? <Ruler /> : <Hand />}{" "}
              {measure ? "About the scale" : still ? "Explore parts" : "Drag to rotate"} <CircleHelp />
            </button>
          </div>
          {focus ? (
            <button className={s.back} onClick={() => inspect(null)}>
              <ArrowLeft /> Full detector
            </button>
          ) : (
            <div className={s.dock} role="group" aria-label="Detector views">
              {modes.map((m) => {
                const [name, Icon] = options[m];
                return (
                  <button
                    key={m}
                    className={m === "build" ? s.build : ""}
                    aria-pressed={mode === m}
                    onClick={() => mode !== m && change(m)}
                  >
                    <Icon />
                    {name}
                  </button>
                );
              })}
            </div>
          )}
          {full && (measure || !active) ? (
            <span />
          ) : full ? (
            <button
              className={s.link}
              onClick={() => {
                setClean(true);
                canvas.current?.focus({ preventScroll: true });
              }}
            >
              <Scan /> Hide controls
            </button>
          ) : (
            <a className={s.link} href="#signal">
              Signal lab <ArrowDown />
            </a>
          )}
        </div>
        {clean && (
          <button className={s.restore} aria-label="Show controls" onClick={() => setClean(false)}>
            <Expand />
          </button>
        )}
      </div>
      <dialog ref={helpBox} className={s.help} onClose={() => setHelp(false)}>
        <div className={s.detailHead}>
          <h2>{measure ? "About the scale" : "Explore the detector"}</h2>
          <button className={s.icon} aria-label="Close help" onClick={() => helpBox.current?.close()}>
            <X />
          </button>
        </div>
        <p>
          {measure
            ? "Dimensions uses the published lengths in a side view. Minelab gives the full detector length. XP gives the stem length without the coil. The drawing shows estimated endpoints. Other dimensions and cable routing are reconstructed from images. Select 3D view to rotate again."
            : still
              ? "Choose a part to view its illustration. Retry 3D to restore the interactive model."
              : "Tap a part to inspect it. Drag sideways to rotate. In full screen, drag in any direction, pinch or scroll to zoom, and use two fingers to pan. On a computer, hold Shift while dragging to pan."}
        </p>
        {!still && (
          <p>
            Focus the model and use the arrow keys to rotate, + and − to zoom and Home to reset. Escape closes
            a close-up or leaves full screen.
          </p>
        )}
        {!still && (
          <p>
            In full screen, the camera saves the full model as a transparent PNG. Hide controls for a clean
            recording and tap the model to bring them back.
          </p>
        )}
        <p>
          Choose the search coil to see its winding layers. In Build it, match each piece to a numbered
          position. These six groups are for the puzzle. Use the manufacturer’s manual for actual assembly.
        </p>
        <div className={s.answers}>
          {order.map((id) => (
            <button
              key={id}
              onClick={() => {
                helpBox.current?.close();
                spin(false);
                setView({
                  ...view,
                  mode: building ? "assembled" : mode,
                  focus: id,
                  layer: undefined,
                  dimensioned: false,
                });
              }}
            >
              {info[id].name}
            </button>
          ))}
        </div>
        <a
          href="#compare"
          onClick={(event) => {
            helpBox.current?.close();
            if (!full) return;
            event.preventDefault();
            setClean(false);
            setFull(false);
            const exit =
              document.fullscreenElement === section.current
                ? document.exitFullscreen().catch(() => {})
                : Promise.resolve();
            void exit.then(() =>
              requestAnimationFrame(() => {
                location.hash = "compare";
                document.getElementById("compare")?.scrollIntoView();
              }),
            );
          }}
        >
          Compare technical specifications <ArrowDown />
        </a>
      </dialog>
    </section>
  );

  return (
    <>
      {viewer}
      <PartnerGraphic model={model} />
    </>
  );
}
