"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";
import CarSVG from "./CarSVG";
import { useSound } from "@/lib/sound";

function StartLights({ onDone }: { onDone: () => void }) {
  const [lit, setLit] = useState(0);
  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    for (let i = 1; i <= 5; i++) timers.push(setTimeout(() => setLit(i), 350 + i * 330));
    timers.push(setTimeout(() => setLit(0), 350 + 5 * 330 + 700)); // lights out
    timers.push(setTimeout(onDone, 350 + 5 * 330 + 1100));
    return () => timers.forEach(clearTimeout);
  }, [onDone]);
  return (
    <motion.div
      className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-black"
      exit={{ opacity: 0, scale: 1.08 }}
      transition={{ duration: 0.7 }}
      role="status"
      aria-label="Intro: start lights sequence"
    >
      <div className="flex gap-3 sm:gap-6">
        {[1, 2, 3, 4, 5].map((n) => (
          <div key={n} className="flex flex-col gap-2 rounded-lg bg-[#111] p-2 sm:p-3">
            {[0, 1].map((k) => (
              <div
                key={k}
                className="h-10 w-10 rounded-full transition-all duration-100 sm:h-16 sm:w-16"
                style={{
                  background: lit >= n ? "#ff1a0f" : "#2a0a09",
                  boxShadow: lit >= n ? "0 0 40px 10px rgba(255,20,10,.65)" : "none",
                }}
              />
            ))}
          </div>
        ))}
      </div>
      <p className="eyebrow mt-10 !text-silver/70">{lit === 0 ? "Lights out" : "Get ready"}</p>
      <button onClick={onDone} className="mt-6 font-mono text-[0.65rem] uppercase tracking-[0.3em] text-silver/50 underline hover:text-white">
        Skip intro
      </button>
    </motion.div>
  );
}

function Telemetry() {
  const [v, setV] = useState({ speed: 0, rpm: 4000, gear: 1 });
  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const loop = (t: number) => {
      const p = ((t - start) / 1000) % 9; // illustrative 9-second loop
      const s = 120 + 190 * Math.abs(Math.sin(p * 0.35)) ;
      const gear = Math.min(8, Math.max(2, Math.round(s / 42)));
      setV({ speed: Math.round(s), rpm: Math.round(7000 + 5500 * ((s % 42) / 42)), gear });
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <div className="panel clip-tag pointer-events-none absolute right-5 top-28 z-20 hidden w-56 p-4 lg:block xl:right-10" aria-hidden>
      <div className="flex items-end justify-between font-mono">
        <div>
          <p className="text-[0.55rem] uppercase tracking-widest text-silver/50">Speed km/h</p>
          <p className="display text-5xl text-white tabular-nums">{v.speed}</p>
        </div>
        <div className="text-right">
          <p className="text-[0.55rem] uppercase tracking-widest text-silver/50">Gear</p>
          <p className="display text-4xl text-f1red">{v.gear}</p>
        </div>
      </div>
      <div className="mt-3 h-1.5 w-full bg-white/10">
        <div className="h-full bg-gradient-to-r from-neon via-white to-f1red" style={{ width: `${((v.rpm - 7000) / 5500) * 100}%` }} />
      </div>
      <p className="mt-2 font-mono text-[0.55rem] uppercase tracking-widest text-silver/40">Illustrative · simulated</p>
    </div>
  );
}

export default function Hero() {
  const reduced = useReducedMotion();
  const { rev } = useSound();
  const [intro, setIntro] = useState(true);
  const [mounted, setMounted] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    if (reduced) setIntro(false);
  }, [reduced]);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const midY = useTransform(scrollYProgress, [0, 1], ["0%", "45%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const mx = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const carShift = useTransform(sx, [-1, 1], [-24, 24]);
  const bgShift = useTransform(sx, [-1, 1], [14, -14]);

  const streaks = useMemo(
    () => Array.from({ length: 14 }, (_, i) => ({ top: 8 + ((i * 53) % 84), dur: 0.9 + ((i * 37) % 10) / 8, delay: -((i * 29) % 20) / 10, w: 20 + ((i * 17) % 40) })),
    [],
  );
  const sparks = useMemo(
    () => Array.from({ length: 10 }, (_, i) => ({ dx: -40 - ((i * 23) % 90), dy: -20 + ((i * 31) % 60), delay: (i * 0.13) % 1 })),
    [],
  );

  const started = !intro;

  return (
    <section
      id="home"
      ref={ref}
      onMouseMove={(e) => mx.set((e.clientX / window.innerWidth) * 2 - 1)}
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden"
    >
      <AnimatePresence>{mounted && intro && <StartLights onDone={() => setIntro(false)} />}</AnimatePresence>

      {/* Layer 0 — night sky & lights */}
      <motion.div style={{ y: bgY, x: bgShift }} className="absolute -inset-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_30%,rgba(225,6,0,0.28),transparent_55%),radial-gradient(ellipse_at_20%_80%,rgba(56,245,208,0.08),transparent_50%),linear-gradient(180deg,#05050a,#0b0b12_55%,#101018)]" />
        {/* floodlights */}
        {[12, 34, 58, 82].map((l, i) => (
          <div key={l} className="absolute top-[14%]" style={{ left: `${l}%` }}>
            <div className="h-2 w-16 rounded-full bg-white/90 blur-[2px]" />
            <div
              className="mx-auto h-[360px] w-[200px] -translate-y-2 bg-gradient-to-b from-white/15 to-transparent blur-xl"
              style={{ clipPath: "polygon(30% 0, 70% 0, 100% 100%, 0 100%)", opacity: 0.5 + i * 0.05 }}
            />
          </div>
        ))}
      </motion.div>

      {/* Layer 1 — grandstand silhouette */}
      <motion.div style={{ y: midY }} className="absolute inset-x-0 bottom-[22%] h-[26%]">
        <svg viewBox="0 0 1600 200" preserveAspectRatio="none" className="h-full w-full" aria-hidden>
          <path d="M0 200 L0 90 L120 70 L300 80 L460 40 L700 50 L900 20 L1180 60 L1380 40 L1600 80 L1600 200 Z" fill="#0a0a10" />
          {Array.from({ length: 90 }).map((_, i) => (
            <rect key={i} x={20 + i * 17.5} y={110 + ((i * 13) % 50)} width="3" height="3" fill={i % 5 === 0 ? "#e10600" : "#ffffff"} opacity={0.15 + (i % 4) * 0.12} />
          ))}
        </svg>
      </motion.div>

      {/* Speed lines */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        {streaks.map((s, i) => (
          <span key={i} className="streak" style={{ top: `${s.top}%`, width: `${s.w}%`, animationDuration: `${s.dur}s`, animationDelay: `${s.delay}s` }} />
        ))}
      </div>

      {/* Track */}
      <div className="absolute inset-x-0 bottom-0 h-[24%] bg-gradient-to-b from-[#16161c] to-[#050507]">
        <div className="absolute inset-x-0 top-0 h-3 bg-[repeating-linear-gradient(90deg,#e10600_0_40px,#fff_40px_80px)]" />
        <div className="absolute inset-x-0 top-1/2 h-1 bg-[repeating-linear-gradient(90deg,rgba(255,255,255,.6)_0_60px,transparent_60px_140px)]" style={{ animation: reduced ? undefined : "marquee 0.5s linear infinite" }} />
      </div>

      {/* Car */}
      <motion.div
        style={{ x: carShift }}
        className="pointer-events-none absolute bottom-[7%] left-[58%] z-10 w-[min(940px,125vw)] sm:bottom-[12%] sm:left-[64%] -translate-x-1/2 md:left-[66%]"
      >
        <motion.div
          initial={{ x: "-130%", opacity: 0 }}
          animate={started ? { x: 0, opacity: 1 } : {}}
          transition={{ duration: reduced ? 0 : 1.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.div animate={reduced ? {} : { y: [0, -3, 0, -2, 0] }} transition={{ repeat: Infinity, duration: 0.35 }}>
            <CarSVG className="w-full drop-shadow-[0_30px_40px_rgba(225,6,0,0.35)]" wheelSpin={!reduced} />
          </motion.div>
          {/* smoke + sparks at rear */}
          <div className="absolute bottom-[10%] left-[8%]" aria-hidden>
            {[0, 0.6, 1.2, 1.8].map((d) => (
              <span key={d} className="smoke" style={{ animationDelay: `${d}s` }} />
            ))}
            {sparks.map((s, i) => (
              <span key={i} className="spark" style={{ ["--dx" as string]: `${s.dx}px`, ["--dy" as string]: `${s.dy}px`, animationDelay: `${s.delay}s` }} />
            ))}
          </div>
        </motion.div>
      </motion.div>

      <Telemetry />

      {/* Copy */}
      <motion.div style={{ y: textY, opacity: fade }} className="relative z-20 mx-auto w-full max-w-[1500px] px-5 pb-64 pt-28 sm:pb-40 md:px-10 md:pb-0">
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          animate={started ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.3 }}
          className="eyebrow mb-5 flex items-center gap-3"
        >
          <span className="h-px w-10 bg-f1red" /> An independent fan experience
        </motion.p>
        <h1 className="display text-[clamp(3rem,10.5vw,10rem)]">
          {["PURE SPEED.", "PRECISION.", "PASSION."].map((line, i) => (
            <span key={line} className="block overflow-hidden">
              <motion.span
                className={`block ${i === 2 ? "text-f1red" : ""}`}
                initial={{ y: "110%" }}
                animate={started ? { y: 0 } : {}}
                transition={{ delay: 0.35 + i * 0.14, duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={started ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1 }}
          className="mt-7 max-w-md text-lg text-silver md:text-xl"
        >
          Enter the world of Formula 1 — where milliseconds define legends.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={started ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.2 }}
          className="mt-9 flex flex-wrap gap-4"
        >
          <a href="#explained" className="btn-red" onClick={rev}>
            Explore the world of F1
          </a>
          <a href="#cars" className="btn-ghost">
            Discover the machines
          </a>
        </motion.div>
      </motion.div>

      <a
        href="#cars"
        className="absolute bottom-3 left-1/2 z-20 hidden -translate-x-1/2 flex-col sm:flex items-center gap-1 font-mono text-[0.6rem] uppercase tracking-[0.35em] text-silver/70 hover:text-white"
      >
        Scroll to explore
        <motion.span animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.4 }}>
          <ChevronDown size={18} />
        </motion.span>
      </a>
    </section>
  );
}
