"use client";

import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { Gauge, Info, Wind, Zap, Scale, Timer } from "lucide-react";
import SectionHeading from "./SectionHeading";
import CarSVG from "./CarSVG";
import { HOTSPOTS, VIEWS, type ViewKey } from "./CarScene3D";
import { useSound } from "@/lib/sound";

const CarScene3D = dynamic(() => import("./CarScene3D"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full items-center justify-center font-mono text-xs uppercase tracking-widest text-silver/60">
      Loading 3D model…
    </div>
  ),
});

class Boundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

function webglOK() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

function Fallback() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 p-6 text-center">
      <CarSVG className="w-full max-w-xl" />
      <p className="font-mono text-xs uppercase tracking-widest text-silver/60">
        3D view unavailable on this device — showing illustration
      </p>
    </div>
  );
}

function Count({ to, suffix = "", prefix = "", decimals = 0 }: { to: number; suffix?: string; prefix?: string; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [v, setV] = useState(0);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (!inView) return;
    if (reduced) return;
    const c = animate(0, to, { duration: 1.6, ease: "easeOut", onUpdate: setV });
    return () => c.stop();
  }, [inView, to, reduced]);
  return (
    <span ref={ref}>
      {prefix}
      {(reduced ? to : v).toFixed(decimals)}
      {suffix}
    </span>
  );
}

const SPECS = [
  { icon: Zap, label: "Power unit", value: <>Hybrid <span className="text-f1red">V6 turbo</span></>, note: "Combustion engine plus electrical energy recovery" },
  { icon: Gauge, label: "Combined output", value: <>~<Count to={1000} /> hp</>, note: "Approximate; varies by team and rules era" },
  { icon: Timer, label: "0–100 km/h", value: <>~<Count to={2.6} decimals={1} /> s</>, note: "Approximate; depends on track grip and setup" },
  { icon: Wind, label: "Top speed", value: <>~<Count to={350} /> km/h</>, note: "Approximate; configuration-dependent" },
  { icon: Scale, label: "Weight", value: <>Regulated</>, note: "A minimum is set by the rules and changes between regulation eras" },
  { icon: Info, label: "Aerodynamics", value: <>Downforce <span className="text-neon">vs</span> drag</>, note: "A constant trade-off tuned for each circuit" },
];

export default function Machines() {
  const [view, setView] = useState<ViewKey>("aero");
  const [active, setActive] = useState<string | null>(null);
  const [gl, setGl] = useState<boolean | null>(null);
  const reduced = useReducedMotion();
  const { rev, click } = useSound();
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setGl(webglOK());
  }, []);
  const hs = HOTSPOTS.find((h) => h.id === active);

  return (
    <section id="cars" className="relative px-5 py-28 md:px-10">
      <div className="mx-auto max-w-[1500px]">
        <SectionHeading
          eyebrow="01 — The Machines"
          title="Engineered to defy limits"
          kicker="Drag to feel the car turn with your mouse. Pick an angle, then explore the glowing hotspots to see what each part does."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          <div className="panel relative h-[480px] overflow-hidden sm:h-[560px]">
            {gl === null ? null : gl ? (
              <Boundary fallback={<Fallback />}>
                <CarScene3D view={view} active={active} onHotspot={setActive} tilt={!reduced} />
              </Boundary>
            ) : (
              <Fallback />
            )}
            <div className="pointer-events-none absolute left-4 top-4 font-mono text-[0.6rem] uppercase tracking-widest text-silver/60">
              Stylised 3D model · not a specific team&apos;s car
            </div>
            <div className="absolute inset-x-3 bottom-3 flex flex-wrap gap-2">
              {(Object.keys(VIEWS) as ViewKey[]).map((k) => (
                <button
                  key={k}
                  onClick={() => {
                    setView(k);
                    click();
                  }}
                  aria-pressed={view === k}
                  className={`clip-tag px-3 py-2 font-display text-sm font-bold uppercase tracking-wider transition-colors ${
                    view === k ? "bg-f1red text-white" : "bg-black/70 text-silver hover:bg-white/15"
                  }`}
                >
                  {VIEWS[k].label}
                </button>
              ))}
              <button onClick={rev} className="clip-tag ml-auto bg-white px-3 py-2 font-display text-sm font-bold uppercase tracking-wider text-black hover:bg-silver" title="Plays only when sound is on">
                Rev engine
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div className="panel min-h-[150px] p-6" aria-live="polite">
              <p className="eyebrow mb-2">Engineering callout</p>
              {hs ? (
                <motion.div key={hs.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                  <h3 className="display text-3xl">{hs.label}</h3>
                  <p className="mt-3 text-silver/85">{hs.text}</p>
                </motion.div>
              ) : (
                <p className="text-silver/70">Hover or tap a hotspot on the car — or choose one below — to reveal how that component works.</p>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {HOTSPOTS.map((h) => (
                <button
                  key={h.id}
                  onClick={() => setActive(active === h.id ? null : h.id)}
                  aria-pressed={active === h.id}
                  className={`border px-3 py-2 font-mono text-[0.65rem] uppercase tracking-widest ${
                    active === h.id ? "border-f1red bg-f1red/20 text-white" : "border-line text-silver/70 hover:border-white/40"
                  }`}
                >
                  {h.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8">
          <p className="eyebrow mb-3">Performance dashboard · approximate values</p>
          <div className="grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {SPECS.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="carbon p-6"
              >
                <div className="flex items-center gap-2 text-silver/60">
                  <s.icon size={16} className="text-f1red" />
                  <span className="font-mono text-[0.65rem] uppercase tracking-widest">{s.label}</span>
                </div>
                <p className="display mt-3 text-4xl tabular-nums">{s.value}</p>
                <p className="mt-2 text-sm text-silver/60">{s.note}</p>
              </motion.div>
            ))}
          </div>
          <p className="mt-3 text-xs text-silver/50">
            Figures are rounded, indicative values and differ between teams and regulation eras. They are not official specifications.
          </p>
        </div>
      </div>
    </section>
  );
}
