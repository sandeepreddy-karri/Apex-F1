"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { Play, RotateCcw } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { useSound } from "@/lib/sound";

// Lightweight canvas mini-game: drive a car around an oval-ish circuit. Loop only runs while visible.
const W = 900;
const H = 520;
const CX = W / 2;
const CY = H / 2;
const RX = 330; // centre-line radii
const RY = 170;
const HALF = 46; // half track width (in "radial" units, approximated)

type Car = { x: number; y: number; a: number; v: number };

function trackDistance(x: number, y: number) {
  // normalised ellipse distance mapped back to pixels (approx.)
  const nx = (x - CX) / RX;
  const ny = (y - CY) / RY;
  const r = Math.hypot(nx, ny);
  const scale = (RX + RY) / 2;
  return Math.abs(r - 1) * scale;
}

export default function FeelTheRace() {
  const ref = useRef<HTMLCanvasElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const inView = useInView(wrap, { margin: "-20% 0px" });
  const keys = useRef<Record<string, boolean>>({});
  const car = useRef<Car>({ x: CX, y: CY + RY, a: 0, v: 0 });
  const [hud, setHud] = useState({ speed: 0, gear: 1, lap: 0, lapTime: 0, best: 0, off: false });
  const [started, setStarted] = useState(false);
  const lapState = useRef({ lap: 0, t0: 0, best: 0, prevSide: 1, ready: false });
  const { engineSet, engineStop } = useSound();

  const reset = useCallback(() => {
    car.current = { x: CX, y: CY + RY, a: 0, v: 0 };
    lapState.current = { lap: 0, t0: performance.now(), best: lapState.current.best, prevSide: 1, ready: false };
  }, []);

  useEffect(() => {
    try {
      const b = Number(localStorage.getItem("apex-best") || 0);
      if (b) {
        lapState.current.best = b;
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setHud((h) => ({ ...h, best: b }));
      }
    } catch {}
  }, []);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      if (["arrowup", "arrowdown", "arrowleft", "arrowright", " "].includes(k) && inView && started) e.preventDefault();
      keys.current[k] = true;
    };
    const up = (e: KeyboardEvent) => { keys.current[e.key.toLowerCase()] = false; };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => { window.removeEventListener("keydown", down); window.removeEventListener("keyup", up); };
  }, [inView, started]);

  useEffect(() => {
    const cvs = ref.current;
    if (!cvs) return;
    const ctx = cvs.getContext("2d");
    if (!ctx) return;
    let raf = 0;
    let last = performance.now();
    let acc = 0;

    const draw = (off: boolean) => {
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = "#0a0a0d";
      ctx.fillRect(0, 0, W, H);
      // kerbs/track
      const ring = (rx: number, ry: number, w: number, color: string, dash: number[] = []) => {
        ctx.beginPath();
        ctx.ellipse(CX, CY, rx, ry, 0, 0, Math.PI * 2);
        ctx.lineWidth = w;
        ctx.strokeStyle = color;
        ctx.setLineDash(dash);
        ctx.stroke();
        ctx.setLineDash([]);
      };
      ring(RX, RY, HALF * 2 + 14, "#e10600", [18, 18]);
      ring(RX, RY, HALF * 2 + 6, "#ffffff", [18, 18]);
      ring(RX, RY, HALF * 2 - 4, "#1a1a20");
      ring(RX, RY, 2, "rgba(255,255,255,.35)", [14, 16]);
      // start line
      ctx.fillStyle = "#fff";
      for (let i = 0; i < 6; i++) ctx.fillRect(CX - 4 + (i % 2) * 4, CY + RY - HALF + i * 15, 4, 8);
      // car
      const c = car.current;
      ctx.save();
      ctx.translate(c.x, c.y);
      ctx.rotate(c.a);
      ctx.fillStyle = "#000";
      [[-12, -10], [-12, 10], [10, -10], [10, 10]].forEach(([x, y]) => ctx.fillRect(x - 4, y - 3, 8, 6));
      ctx.fillStyle = off ? "#ff9f0a" : "#e10600";
      ctx.beginPath();
      ctx.moveTo(18, 0); ctx.lineTo(-14, -6); ctx.lineTo(-16, 6); ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#fff";
      ctx.fillRect(-16, -9, 3, 18);
      ctx.restore();
    };

    const step = (now: number) => {
      raf = requestAnimationFrame(step);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const c = car.current;
      const k = keys.current;
      const up = k["arrowup"] || k["w"];
      const down = k["arrowdown"] || k["s"];
      const left = k["arrowleft"] || k["a"];
      const right = k["arrowright"] || k["d"];
      const off = trackDistance(c.x, c.y) > HALF;
      const maxV = off ? 90 : 330;
      if (started) {
        if (up) c.v += 160 * dt;
        else c.v -= 60 * dt;
        if (down) c.v -= 260 * dt;
        c.v = Math.max(0, Math.min(maxV + (off ? 0 : 0), c.v));
        if (off && c.v > maxV) c.v -= 300 * dt;
        const steer = (left ? -1 : 0) + (right ? 1 : 0);
        c.a += steer * (1.2 + 0.0 * c.v) * dt * Math.min(1, c.v / 60);
        c.x += Math.cos(c.a) * c.v * dt * 1.0;
        c.y += Math.sin(c.a) * c.v * dt * 1.0;
        // lap detection: crossing x = CX going in +x direction at the bottom straight
        const ls = lapState.current;
        const side = c.x >= CX ? 1 : -1;
        const nearBottom = c.y > CY + RY - HALF - 20 && c.y < CY + RY + HALF + 20;
        if (nearBottom && ls.prevSide === -1 && side === 1 && ls.ready) {
          const t = (now - ls.t0) / 1000;
          ls.lap += 1;
          if (ls.lap > 0 && (ls.best === 0 || t < ls.best)) {
            ls.best = t;
            try { localStorage.setItem("apex-best", String(t)); } catch {}
          }
          ls.t0 = now;
          ls.ready = false;
        }
        if (c.y < CY) ls.ready = true; // must visit the top half to count a lap
        if (nearBottom) ls.prevSide = side;
        if (ls.lap === 0 && c.x > CX + 5 && nearBottom && !ls.ready) ls.t0 = ls.t0 || now;
        engineSet(c.v / 330);
      }
      acc += dt;
      draw(off);
      if (acc > 0.1) {
        acc = 0;
        const ls = lapState.current;
        const spd = Math.round(c.v * 1.0);
        setHud({
          speed: spd,
          gear: Math.max(1, Math.min(8, Math.ceil(spd / 42))),
          lap: ls.lap,
          lapTime: started ? (now - ls.t0) / 1000 : 0,
          best: ls.best,
          off,
        });
      }
    };

    if (inView) {
      last = performance.now();
      raf = requestAnimationFrame(step);
    } else {
      engineStop();
      draw(false);
    }
    return () => { cancelAnimationFrame(raf); };
  }, [inView, started, engineSet, engineStop]);

  const hold = (key: string, on: boolean) => () => { keys.current[key] = on; };
  const btn = (label: string, key: string, cls = "") => (
    <button
      onPointerDown={hold(key, true)}
      onPointerUp={hold(key, false)}
      onPointerLeave={hold(key, false)}
      onPointerCancel={hold(key, false)}
      className={`select-none touch-none border border-line bg-white/10 px-6 py-5 font-display text-xl font-bold uppercase active:bg-f1red ${cls}`}
      aria-label={label}
    >
      {label}
    </button>
  );

  return (
    <section id="feel" className="carbon relative px-5 py-28 md:px-10">
      <div className="mx-auto max-w-[1300px]">
        <SectionHeading eyebrow="09 — Interactive" title="Feel the race" kicker="Take the wheel. Arrow keys or WASD to drive; stay on the tarmac, catch the apex, set a lap time." />
        <div ref={wrap} className="mt-10">
          <div className="panel relative overflow-hidden">
            <canvas ref={ref} width={W} height={H} className="block h-auto w-full" aria-label="Top-down driving mini-game" />
            <div className="pointer-events-none absolute inset-x-0 top-0 flex flex-wrap items-start justify-between gap-2 p-4 font-mono text-xs uppercase tracking-widest">
              <div className="bg-black/70 p-3">
                <p className="text-silver/60">Speed</p>
                <p className="display text-4xl tabular-nums">{hud.speed}<span className="ml-1 text-base text-silver/60">km/h</span></p>
              </div>
              <div className="bg-black/70 p-3 text-center">
                <p className="text-silver/60">Gear</p>
                <p className="display text-4xl text-f1red">{hud.gear}</p>
              </div>
              <div className="bg-black/70 p-3 text-right">
                <p className="text-silver/60">Lap {hud.lap}</p>
                <p className="display text-3xl tabular-nums">{hud.lapTime.toFixed(1)}s</p>
                <p className="text-silver/60">Best {hud.best ? hud.best.toFixed(1) + "s" : "—"}</p>
              </div>
            </div>
            {hud.off && started && <p className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-amber-500 px-3 py-1 font-mono text-xs font-bold uppercase text-black">Off track — slow down!</p>}
            {!started && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-black/70 text-center">
                <p className="display text-5xl">Ready?</p>
                <button className="btn-red" onClick={() => { reset(); setStarted(true); }}>
                  <Play size={16} /> Start engine
                </button>
                <p className="font-mono text-xs uppercase tracking-widest text-silver/60">Sound is optional — switch it on in the nav bar</p>
              </div>
            )}
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
            <div className="grid grid-cols-3 gap-2 md:hidden" aria-label="Touch controls">
              {btn("←", "arrowleft")}
              <div className="grid gap-2">{btn("Gas", "arrowup")}{btn("Brake", "arrowdown")}</div>
              {btn("→", "arrowright")}
            </div>
            <button className="btn-ghost" onClick={() => { reset(); engineStop(); }}>
              <RotateCcw size={16} /> Reset car
            </button>
            <p className="max-w-md text-xs text-silver/50">A simplified game for fun — not a physics simulator. The loop pauses when this section is off-screen.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
