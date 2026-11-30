"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Flag, Play, RotateCcw, Trophy, Users } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { useSound } from "@/lib/sound";

/* ---------- Weekend timeline ---------- */
const DAYS = {
  Friday: [
    { t: "Practice 1", d: "60 minutes. Teams test setups, tyres and aero on a fresh track." },
    { t: "Practice 2", d: "60 minutes. Long runs and race simulations to understand tyre wear." },
  ],
  Saturday: [
    { t: "Practice 3", d: "A final short session to fine-tune before qualifying." },
    { t: "Qualifying", d: "Three knock-out rounds (Q1, Q2, Q3) decide the starting grid. Fastest lap in Q3 takes pole." },
  ],
  Sunday: [
    { t: "Grand Prix", d: "Around 300 km (about 90 minutes to two hours). Points go to the top ten finishers." },
  ],
} as const;

function Weekend() {
  const [day, setDay] = useState<keyof typeof DAYS>("Friday");
  const [sprint, setSprint] = useState(false);
  const { click } = useSound();
  const sessions = sprint
    ? {
        Friday: [{ t: "Practice 1", d: "Only one practice session on sprint weekends." }, { t: "Sprint Qualifying", d: "A short qualifying that sets the grid for the sprint." }],
        Saturday: [{ t: "Sprint", d: "A short race of roughly 100 km that awards points to the top finishers." }, { t: "Qualifying", d: "Sets the grid for Sunday's Grand Prix." }],
        Sunday: [...DAYS.Sunday],
      }
    : DAYS;
  return (
    <div className="panel p-6 md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h3 className="display text-3xl">How a Grand Prix weekend works</h3>
        <label className="flex cursor-pointer items-center gap-3 font-mono text-xs uppercase tracking-widest text-silver/80">
          <input type="checkbox" className="h-4 w-4 accent-red-600" checked={sprint} onChange={(e) => setSprint(e.target.checked)} />
          Sprint weekend format
        </label>
      </div>
      <div className="mt-6 grid grid-cols-3 gap-2" role="tablist">
        {(Object.keys(DAYS) as (keyof typeof DAYS)[]).map((d) => (
          <button
            key={d}
            role="tab"
            aria-selected={day === d}
            onClick={() => {
              setDay(d);
              click();
            }}
            className={`relative py-3 font-display text-lg font-bold uppercase tracking-wider ${day === d ? "text-white" : "text-silver/60 hover:text-white"}`}
          >
            {d}
            {day === d && <motion.span layoutId="day-bar" className="absolute inset-x-0 -bottom-px h-1 bg-f1red" />}
          </button>
        ))}
      </div>
      <div className="border-t border-line pt-6">
        <AnimatePresence mode="wait">
          <motion.ul key={day + sprint} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-4" role="tabpanel">
            {sessions[day].map((s, i) => (
              <li key={s.t} className="flex gap-4">
                <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center bg-f1red font-display font-black">{i + 1}</span>
                <div>
                  <p className="font-display text-2xl font-bold uppercase">{s.t}</p>
                  <p className="text-silver/75">{s.d}</p>
                </div>
              </li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ---------- Pit stop ---------- */
function PitStop() {
  const [phase, setPhase] = useState<"idle" | "in" | "work" | "out">("idle");
  const [time, setTime] = useState(0);
  const { rev } = useSound();

  useEffect(() => {
    if (phase === "idle") return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    if (phase === "in") timers.push(setTimeout(() => setPhase("work"), 900));
    if (phase === "work") {
      const start = performance.now();
      const id = setInterval(() => setTime((performance.now() - start) / 1000), 30);
      timers.push(setTimeout(() => { clearInterval(id); setTime(2.4); setPhase("out"); }, 2400));
      return () => { clearInterval(id); timers.forEach(clearTimeout); };
    }
    if (phase === "out") timers.push(setTimeout(() => setPhase("idle"), 1100));
    return () => timers.forEach(clearTimeout);
  }, [phase]);

  const carX = phase === "idle" ? "-30%" : phase === "in" || phase === "work" ? "35%" : "130%";
  return (
    <div className="panel relative overflow-hidden p-6 md:p-8">
      <div className="flex items-start justify-between">
        <h3 className="display text-3xl">The pit stop</h3>
        <div className="text-right font-mono">
          <p className="text-[0.6rem] uppercase tracking-widest text-silver/50">Stop time (illustrative)</p>
          <p className="display text-4xl tabular-nums text-f1red">{time.toFixed(1)}s</p>
        </div>
      </div>
      <p className="mt-2 max-w-lg text-silver/75">
        About twenty mechanics change four tyres in a couple of seconds. Press play to see the choreography.
      </p>
      <div className="relative mt-6 h-36 overflow-hidden border border-line bg-[#0c0c10]">
        <div className="absolute inset-x-0 bottom-3 h-px bg-white/20" />
        {/* crew */}
        {phase === "work" &&
          [20, 38, 60, 78].map((l, i) => (
            <motion.span key={l} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: i * 0.05 }} className="absolute bottom-4 h-5 w-5 rounded-full bg-neon" style={{ left: `${l + 12}%` }} />
          ))}
        <motion.div className="absolute bottom-4 h-12 w-40" initial={false} animate={{ left: carX }} transition={{ duration: phase === "out" ? 0.6 : 0.8, ease: phase === "out" ? "easeIn" : "easeOut" }}>
          <div className="relative h-full w-full">
            <div className="absolute bottom-3 left-0 right-0 h-5 rounded-sm bg-f1red" />
            <div className="absolute bottom-6 left-10 h-5 w-14 rounded-t-full bg-f1red/80" />
            <div className="absolute bottom-0 left-4 h-8 w-8 rounded-full border-4 border-zinc-700 bg-black" />
            <div className="absolute bottom-0 right-4 h-8 w-8 rounded-full border-4 border-zinc-700 bg-black" />
          </div>
        </motion.div>
        <div className="absolute right-4 top-3 font-mono text-[0.6rem] uppercase tracking-widest text-silver/50">
          {phase === "idle" ? "Ready" : phase === "in" ? "Entering pit lane" : phase === "work" ? "Wheels off · wheels on" : "Released"}
        </div>
      </div>
      <button
        disabled={phase !== "idle"}
        onClick={() => {
          setTime(0);
          setPhase("in");
          rev();
        }}
        className="btn-red mt-5 disabled:opacity-50"
      >
        <Play size={16} /> Start pit stop
      </button>
    </div>
  );
}

/* ---------- Tyres ---------- */
const TYRES = [
  { n: "Soft", c: "#ff3b30", grip: 95, life: 35, note: "Fastest over one lap, but wears quickly." },
  { n: "Medium", c: "#ffd60a", grip: 78, life: 65, note: "A balance of pace and durability." },
  { n: "Hard", c: "#f2f2f2", grip: 62, life: 92, note: "Slowest but lasts the longest." },
  { n: "Intermediate", c: "#32d74b", grip: 55, life: 55, note: "For damp tracks with light rain." },
  { n: "Wet", c: "#0a84ff", grip: 45, life: 70, note: "For heavy rain; clears lots of water." },
];

function Tyres() {
  const [sel, setSel] = useState(0);
  const t = TYRES[sel];
  return (
    <div className="panel p-6 md:p-8">
      <h3 className="display text-3xl">Tyre compounds</h3>
      <div className="mt-5 flex flex-wrap gap-3">
        {TYRES.map((x, i) => (
          <button key={x.n} onClick={() => setSel(i)} aria-pressed={sel === i} aria-label={x.n} className={`flex h-16 w-16 items-center justify-center rounded-full border-[6px] bg-black transition-transform hover:scale-105 ${sel === i ? "scale-110" : "opacity-70"}`} style={{ borderColor: x.c }}>
            <span className="font-display text-xl font-black" style={{ color: x.c }}>{x.n[0]}</span>
          </button>
        ))}
      </div>
      <div className="mt-6 space-y-4">
        {[["Grip", t.grip], ["Durability", t.life]].map(([label, val]) => (
          <div key={label as string}>
            <div className="mb-1 flex justify-between font-mono text-[0.65rem] uppercase tracking-widest text-silver/70">
              <span>{label}</span><span>{val}%</span>
            </div>
            <div className="h-2 bg-white/10">
              <motion.div className="h-full" style={{ background: t.c }} animate={{ width: `${val}%` }} transition={{ type: "spring", stiffness: 90, damping: 18 }} />
            </div>
          </div>
        ))}
      </div>
      <p className="mt-5 text-silver/80"><strong className="text-white">{t.n}:</strong> {t.note}</p>
      <p className="mt-2 text-xs text-silver/50">Relative, illustrative ratings — not measured data.</p>
    </div>
  );
}

/* ---------- Strategy ---------- */
const STRATEGIES = [
  { name: "One stop", stints: [{ c: "#ffd60a", p: 45, n: "Medium" }, { c: "#f2f2f2", p: 55, n: "Hard" }], note: "Fewer stops mean less time in the pit lane, but older tyres late in the race." },
  { name: "Two stops", stints: [{ c: "#ff3b30", p: 28, n: "Soft" }, { c: "#ffd60a", p: 38, n: "Medium" }, { c: "#ff3b30", p: 34, n: "Soft" }], note: "Fresher, faster tyres on track, at the cost of another pit stop." },
  { name: "Undercut", stints: [{ c: "#ff3b30", p: 20, n: "Soft" }, { c: "#f2f2f2", p: 80, n: "Hard" }], note: "Pitting earlier than a rival to gain time on fresh tyres, then rejoin ahead." },
];

function Strategy() {
  const [i, setI] = useState(0);
  const s = STRATEGIES[i];
  return (
    <div className="panel p-6 md:p-8">
      <h3 className="display text-3xl">Race strategy</h3>
      <div className="mt-5 flex flex-wrap gap-2">
        {STRATEGIES.map((x, k) => (
          <button key={x.name} onClick={() => setI(k)} aria-pressed={i === k} className={`px-4 py-2 font-display text-sm font-bold uppercase tracking-wider ${i === k ? "bg-f1red" : "border border-line text-silver/70 hover:border-white/40"}`}>
            {x.name}
          </button>
        ))}
      </div>
      <div className="mt-6 flex h-14 w-full gap-1 overflow-hidden" aria-label={`${s.name} stint plan`}>
        {s.stints.map((st, k) => (
          <motion.div key={s.name + k} initial={{ width: 0 }} animate={{ width: `${st.p}%` }} transition={{ delay: k * 0.15, duration: 0.6 }} className="flex items-center justify-center font-display text-sm font-bold uppercase text-black" style={{ background: st.c }}>
            {st.n}
          </motion.div>
        ))}
      </div>
      <div className="mt-1 flex justify-between font-mono text-[0.6rem] uppercase tracking-widest text-silver/50">
        <span>Start</span><span>Race distance</span><span>Finish</span>
      </div>
      <p className="mt-4 text-silver/80">{s.note}</p>
    </div>
  );
}

/* ---------- Championships ---------- */
function Championships() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {[
        { icon: Users, t: "Drivers' Championship", d: "Every driver collects points based on finishing position. The driver with the most points over the season is World Champion." },
        { icon: Trophy, t: "Constructors' Championship", d: "The points of a team's two drivers are added together. The team with the most points wins the Constructors' title." },
      ].map((c) => (
        <motion.div key={c.t} whileHover={{ y: -6 }} className="panel p-6">
          <c.icon className="text-f1red" />
          <h3 className="display mt-3 text-3xl">{c.t}</h3>
          <p className="mt-2 text-silver/75">{c.d}</p>
        </motion.div>
      ))}
    </div>
  );
}

export default function Explained() {
  return (
    <section id="explained" className="carbon relative px-5 py-28 md:px-10">
      <div className="mx-auto max-w-[1500px]">
        <SectionHeading eyebrow="02 — F1 Explained" title="More than a race" kicker="New to Formula 1? Here's the whole sport in five interactive minutes." />

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {[
            { icon: Flag, t: "What is Formula 1?", d: "The world's top single-seater motorsport series. Teams design and build their own cars and compete at circuits around the world each season." },
            { icon: Users, t: "Teams & drivers", d: "Each team fields two drivers. Both score points for their own championship and for their team." },
            { icon: RotateCcw, t: "A season", d: "A calendar of Grands Prix, mostly weekends, across several continents from spring through late autumn." },
          ].map((c, i) => (
            <motion.div key={c.t} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="panel p-6">
              <c.icon className="text-f1red" />
              <h3 className="display mt-3 text-2xl">{c.t}</h3>
              <p className="mt-2 text-silver/75">{c.d}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <Weekend />
          <PitStop />
          <Tyres />
          <Strategy />
        </div>
        <div className="mt-6">
          <Championships />
        </div>
      </div>
    </section>
  );
}
