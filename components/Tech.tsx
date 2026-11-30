"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { useSound } from "@/lib/sound";

const TOPICS = [
  { id: "aero", t: "Aerodynamics", d: "Wings, floor and bodywork manipulate airflow to press the car onto the track, letting it corner at speeds that seem impossible." },
  { id: "downforce", t: "Downforce", d: "Air flowing over inverted wings and under the floor creates a downward force, increasing tyre grip as speed rises." },
  { id: "drag", t: "Drag", d: "The same shapes that create downforce also resist forward motion. Teams trade one off against the other for every circuit." },
  { id: "hybrid", t: "Hybrid power units", d: "A turbocharged V6 combustion engine is paired with electric motors that deploy stored energy for extra power." },
  { id: "ers", t: "Energy recovery", d: "Energy normally lost as heat during braking and from exhaust gases is captured, stored in a battery and redeployed." },
  { id: "tyres", t: "Tyre compounds", d: "Softer compounds give more grip but wear faster. Choosing when to use each compound shapes every race." },
  { id: "brakes", t: "Brake technology", d: "Carbon brakes operate at extremely high temperatures and can slow a car from very high speeds in a remarkably short distance." },
  { id: "telemetry", t: "Telemetry", d: "Hundreds of sensors stream data to the pit wall, helping engineers monitor the car's health and performance in real time." },
  { id: "strategy", t: "Race strategy", d: "Engineers model fuel, tyre wear, traffic and weather to decide when to pit and how hard to push." },
  { id: "pit", t: "Pit-stop engineering", d: "Wheel guns, rehearsed choreography and tuned equipment let crews change tyres in a couple of seconds." },
  { id: "sim", t: "Simulation & data", d: "Teams use computer simulation, wind tunnels and driver-in-the-loop simulators to develop the car before it hits the track." },
];

function AeroDiagram() {
  return (
    <svg viewBox="0 0 400 180" className="h-full w-full" role="img" aria-label="Animated diagram of air flowing over a car shape">
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path
          key={i}
          d={`M0 ${30 + i * 20} C100 ${30 + i * 20}, 130 ${i < 3 ? 10 + i * 12 : 40 + i * 20}, 200 ${i < 3 ? 25 + i * 14 : 60 + i * 18} S320 ${30 + i * 20}, 400 ${30 + i * 20}`}
          fill="none"
          stroke="#38f5d0"
          strokeWidth="1.6"
          strokeDasharray="10 14"
          opacity={0.8 - i * 0.08}
          style={{ animation: `flow ${1.2 + i * 0.12}s linear infinite` }}
        />
      ))}
      <path d="M120 130 L170 105 L240 100 L290 125 L300 140 L110 140 Z" fill="#e10600" />
      <circle cx="145" cy="142" r="14" fill="#0a0a0c" stroke="#444" strokeWidth="3" />
      <circle cx="270" cy="142" r="14" fill="#0a0a0c" stroke="#444" strokeWidth="3" />
      <path d="M200 100 L200 70" stroke="#fff" strokeWidth="2" />
      <text x="212" y="76" fill="#fff" fontSize="9" fontFamily="monospace">DOWNFORCE ↓</text>
    </svg>
  );
}

function EnergyDiagram() {
  return (
    <svg viewBox="0 0 400 180" className="h-full w-full" role="img" aria-label="Diagram of energy recovery between engine, battery and wheels">
      {[
        { x: 20, l: "ENGINE", c: "#e10600" },
        { x: 150, l: "BATTERY", c: "#38f5d0" },
        { x: 280, l: "WHEELS", c: "#ffd800" },
      ].map((n) => (
        <g key={n.l}>
          <rect x={n.x} y="60" width="100" height="60" fill="#111" stroke={n.c} strokeWidth="2" />
          <text x={n.x + 50} y="95" fill="#fff" fontSize="12" textAnchor="middle" fontFamily="monospace">{n.l}</text>
        </g>
      ))}
      <path d="M120 80 H150" stroke="#e10600" strokeWidth="3" strokeDasharray="6 6" style={{ animation: "flow 0.8s linear infinite" }} />
      <path d="M250 80 H280" stroke="#38f5d0" strokeWidth="3" strokeDasharray="6 6" style={{ animation: "flow 0.8s linear infinite" }} />
      <path d="M330 120 V150 H200 V120" fill="none" stroke="#ffd800" strokeWidth="3" strokeDasharray="6 6" style={{ animation: "flow 0.8s linear infinite" }} />
      <text x="265" y="168" fill="#ffd800" fontSize="9" fontFamily="monospace" textAnchor="middle">BRAKING RECOVERY</text>
    </svg>
  );
}

/* ---------- Telemetry (simulated) ---------- */
function Gauge({ label, value, max, unit, color }: { label: string; value: number; max: number; unit: string; color: string }) {
  const pct = Math.min(1, value / max);
  return (
    <div className="panel p-4">
      <p className="font-mono text-[0.6rem] uppercase tracking-widest text-silver/60">{label}</p>
      <p className="display mt-1 text-4xl tabular-nums">
        {Math.round(value)}
        <span className="ml-1 text-base text-silver/60">{unit}</span>
      </p>
      <div className="mt-2 h-1.5 bg-white/10">
        <div className="h-full transition-[width] duration-100" style={{ width: `${pct * 100}%`, background: color }} />
      </div>
    </div>
  );
}

function Dashboard() {
  const [running, setRunning] = useState(true);
  const [v, setV] = useState({ speed: 0, rpm: 0, gear: 1, tyre: 90, brake: 300, g: 0 });
  const raf = useRef(0);
  const { engineSet, engineStop } = useSound();
  const [t0] = useState(() => performance.now());

  useEffect(() => {
    if (!running) {
      engineStop();
      return;
    }
    const loop = (now: number) => {
      const p = ((now - t0) / 1000) % 12; // illustrative 12 s lap section
      // piecewise: accel -> brake -> corner -> accel
      const cyc = p / 12;
      const speed = 90 + 250 * (0.5 + 0.5 * Math.sin(cyc * Math.PI * 2 - 1.2)) ** 1.2;
      const accel = Math.cos(cyc * Math.PI * 2 - 1.2);
      const braking = accel < -0.4 ? (-accel - 0.4) / 0.6 : 0;
      const gear = Math.max(2, Math.min(8, Math.round(speed / 42)));
      setV({
        speed,
        rpm: 7500 + (speed % 42) * 100,
        gear,
        tyre: 88 + 22 * Math.abs(Math.sin(cyc * 6)) + braking * 8,
        brake: 250 + braking * 650,
        g: braking ? -braking * 4.5 : Math.abs(Math.sin(cyc * 9)) * 3.5,
      });
      engineSet((speed - 80) / 280);
      raf.current = requestAnimationFrame(loop);
    };
    raf.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf.current);
  }, [running, t0, engineSet, engineStop]);

  return (
    <div className="panel p-5 md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="eyebrow">Telemetry dashboard</p>
          <p className="mt-1 inline-block bg-amber-500/15 px-2 py-1 font-mono text-[0.65rem] uppercase tracking-widest text-amber-300">Simulated · illustrative values · not live race telemetry</p>
        </div>
        <button onClick={() => setRunning((r) => !r)} className="btn-ghost !py-2">{running ? "Pause" : "Resume"}</button>
      </div>
      <div className="mt-6 grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
        <Gauge label="Speed" value={v.speed} max={350} unit="km/h" color="#38f5d0" />
        <Gauge label="RPM" value={v.rpm} max={15000} unit="rpm" color="#e10600" />
        <div className="panel p-4">
          <p className="font-mono text-[0.6rem] uppercase tracking-widest text-silver/60">Gear</p>
          <p className="display mt-1 text-6xl text-f1red">{v.gear}</p>
        </div>
        <Gauge label="Tyre temp" value={v.tyre} max={130} unit="°C" color="#ffd800" />
        <Gauge label="Brake temp" value={v.brake} max={1000} unit="°C" color="#ff6b35" />
        <Gauge label="G-force" value={Math.abs(v.g)} max={6} unit="g" color="#c77dff" />
      </div>
      <p className="mt-3 text-xs text-silver/50">Engine sound plays only if you have switched sound on in the navigation bar.</p>
    </div>
  );
}

export default function Tech() {
  const [i, setI] = useState(0);
  const { click } = useSound();
  const t = TOPICS[i];
  const diagram = t.id === "ers" || t.id === "hybrid" ? <EnergyDiagram /> : <AeroDiagram />;
  return (
    <section id="technology" className="relative px-5 py-28 md:px-10">
      <div className="mx-auto max-w-[1500px]">
        <SectionHeading eyebrow="08 — Technology" title="Every millimeter matters" kicker="The science behind the speed — pick a topic, then try the telemetry dashboard." />
        <div className="mt-12 grid gap-8 lg:grid-cols-[320px_1fr]">
          <div className="flex gap-2 overflow-x-auto lg:flex-col lg:overflow-visible" role="tablist" aria-orientation="vertical" aria-label="Technology topics">
            {TOPICS.map((x, k) => (
              <button key={x.id} role="tab" aria-selected={k === i} onClick={() => { setI(k); click(); }} className={`shrink-0 border-l-2 px-4 py-2 text-left font-display text-xl font-bold uppercase tracking-wide ${k === i ? "border-f1red bg-white/10 text-white" : "border-line text-silver/60 hover:text-white"}`}>
                {x.t}
              </button>
            ))}
          </div>
          <div className="panel grid gap-6 p-6 md:grid-cols-2 md:p-8">
            <AnimatePresence mode="wait">
              <motion.div key={t.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                <h3 className="display text-4xl md:text-5xl">{t.t}</h3>
                <p className="mt-4 text-lg text-silver/85">{t.d}</p>
              </motion.div>
            </AnimatePresence>
            <div className="min-h-[180px] border border-line bg-black/30 p-3">{diagram}</div>
          </div>
        </div>
        <div className="mt-8">
          <Dashboard />
        </div>
      </div>
    </section>
  );
}
