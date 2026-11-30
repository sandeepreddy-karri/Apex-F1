"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import SectionHeading from "./SectionHeading";

// Original generated scenes (no photographs). To use real photos, replace <Scene/> with <Image/> and add files to /public.
const CATS = ["Race cars", "Pit stops", "Night races", "Circuits", "Drivers", "Cockpit", "Historic F1", "Modern F1", "Rain races", "Podium"] as const;
type Cat = (typeof CATS)[number];

const PALETTE: Record<Cat, [string, string, string]> = {
  "Race cars": ["#2a0505", "#e10600", "#ffffff"],
  "Pit stops": ["#06222a", "#38f5d0", "#ffffff"],
  "Night races": ["#0a0a2a", "#7b61ff", "#ffd800"],
  Circuits: ["#0c1f0c", "#7dff9e", "#ffffff"],
  Drivers: ["#2a1a06", "#ff9a3c", "#ffffff"],
  Cockpit: ["#10101a", "#ff2d4a", "#c9ccd3"],
  "Historic F1": ["#2a2418", "#d9c9a3", "#8a7d5a"],
  "Modern F1": ["#06182a", "#3fa7ff", "#ffffff"],
  "Rain races": ["#0a1822", "#7fb3d5", "#dfefff"],
  Podium: ["#2a2206", "#ffd800", "#ffffff"],
};

function Scene({ cat, seed }: { cat: Cat; seed: number }) {
  const [bg, a, b] = PALETTE[cat];
  const id = `g${cat.replace(/\W/g, "")}${seed}`;
  const x = 40 + ((seed * 47) % 120);
  return (
    <svg viewBox="0 0 400 300" className="h-full w-full" role="img" aria-label={`Illustration: ${cat}`} preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={bg} />
          <stop offset="1" stopColor="#050507" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill={`url(#${id})`} />
      <circle cx={260 + (seed % 3) * 20} cy={80} r={70} fill={a} opacity="0.22" />
      {cat === "Rain races" && Array.from({ length: 40 }).map((_, i) => <line key={i} x1={(i * 37 + seed * 11) % 400} y1={(i * 53) % 220} x2={((i * 37 + seed * 11) % 400) - 8} y2={((i * 53) % 220) + 22} stroke={b} opacity="0.35" />)}
      {cat === "Night races" && Array.from({ length: 24 }).map((_, i) => <circle key={i} cx={(i * 41) % 400} cy={30 + ((i * 29) % 120)} r="2" fill={b} opacity="0.8" />)}
      {cat === "Podium" ? (
        <g>
          <rect x="110" y="160" width="60" height="100" fill={a} opacity="0.5" />
          <rect x="170" y="130" width="60" height="130" fill={a} />
          <rect x="230" y="180" width="60" height="80" fill={a} opacity="0.35" />
          <text x="200" y="165" textAnchor="middle" fontFamily="Impact" fontSize="36" fill="#000">1</text>
        </g>
      ) : cat === "Cockpit" ? (
        <g>
          <circle cx="200" cy="170" r="70" fill="#0c0c10" stroke={a} strokeWidth="6" />
          <rect x="150" y="150" width="100" height="40" rx="12" fill="#18181f" stroke={b} strokeWidth="2" />
          {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={165 + i * 17} cy="170" r="5" fill={i % 2 ? a : b} />)}
        </g>
      ) : cat === "Drivers" ? (
        <g>
          <circle cx="200" cy="130" r="44" fill="#0c0c10" stroke={a} strokeWidth="5" />
          <path d="M156 130 Q200 105 244 130 L244 148 Q200 138 156 148 Z" fill={a} />
          <path d="M120 300 Q130 200 200 190 Q270 200 280 300 Z" fill="#0c0c10" stroke={a} strokeWidth="4" />
        </g>
      ) : cat === "Circuits" ? (
        <path d="M70 200 C60 120 150 70 220 100 C280 126 310 90 335 120 C365 160 320 220 250 215 C190 210 160 180 120 215 C90 235 72 222 70 200 Z" fill="none" stroke={a} strokeWidth="6" strokeLinejoin="round" />
      ) : (
        <g transform={`translate(${x} ${130 + (seed % 3) * 10})`}>
          <rect x="0" y="50" width="230" height="26" rx="10" fill={a} />
          <path d="M40 50 L80 22 L140 22 L190 50 Z" fill={a} opacity="0.9" />
          <rect x="-20" y="26" width="40" height="8" fill={b} />
          <rect x="210" y="68" width="50" height="6" fill={b} />
          <circle cx="50" cy="80" r="20" fill="#000" stroke="#444" strokeWidth="4" />
          <circle cx="190" cy="80" r="20" fill="#000" stroke="#444" strokeWidth="4" />
          {cat === "Pit stops" && [20, 90, 170, 240].map((cx) => <circle key={cx} cx={cx} cy="115" r="8" fill={b} />)}
        </g>
      )}
      <text x="16" y="284" fontFamily="monospace" fontSize="11" letterSpacing="3" fill={b} opacity="0.8">{cat.toUpperCase()}</text>
    </svg>
  );
}

const SHOTS = CATS.flatMap((c, ci) => [0, 1].map((n) => ({ id: `${ci}-${n}`, cat: c, seed: ci * 2 + n, tall: (ci + n) % 3 === 0 })));

export default function Gallery() {
  const [filter, setFilter] = useState<Cat | "All">("All");
  const [open, setOpen] = useState<number | null>(null);
  const [zoom, setZoom] = useState(false);
  const shots = useMemo(() => SHOTS.filter((s) => filter === "All" || s.cat === filter), [filter]);

  const move = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + shots.length) % shots.length)), [shots.length]);

  useEffect(() => {
    if (open === null) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") move(1);
      if (e.key === "ArrowLeft") move(-1);
    };
    window.addEventListener("keydown", key);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", key); document.body.style.overflow = ""; };
  }, [open, move]);

  return (
    <section id="gallery" className="carbon relative px-5 py-28 md:px-10">
      <div className="mx-auto max-w-[1500px]">
        <SectionHeading eyebrow="11 — Gallery" title="The art of racing" kicker="Original illustrated scenes across ten categories — a stand-in gallery ready for licensed photography." />
        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Gallery categories">
          {(["All", ...CATS] as const).map((c) => (
            <button key={c} aria-pressed={filter === c} onClick={() => setFilter(c)} className={`px-3 py-2 font-mono text-[0.65rem] uppercase tracking-widest ${filter === c ? "bg-f1red" : "border border-line text-silver/70 hover:border-white/40"}`}>
              {c}
            </button>
          ))}
        </div>
        <motion.ul layout className="mt-8 columns-1 gap-4 sm:columns-2 lg:columns-4">
          {shots.map((s, i) => (
            <motion.li layout key={s.id} className="mb-4 break-inside-avoid">
              <button onClick={() => { setOpen(i); setZoom(false); }} className={`group relative block w-full overflow-hidden border border-line ${s.tall ? "aspect-[3/4]" : "aspect-[4/3]"}`} aria-label={`Open image: ${s.cat}`}>
                <div className="h-full w-full transition-transform duration-700 group-hover:scale-110"><Scene cat={s.cat} seed={s.seed} /></div>
                <span className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all group-hover:bg-black/40 group-hover:opacity-100"><ZoomIn /></span>
              </button>
            </motion.li>
          ))}
        </motion.ul>
      </div>

      <AnimatePresence>
        {open !== null && shots[open] && (
          <motion.div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/95 p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="dialog" aria-modal="true" aria-label="Image viewer" onClick={() => setOpen(null)}>
            <button className="absolute right-4 top-4 border border-line bg-black p-3 hover:bg-f1red" aria-label="Close" onClick={() => setOpen(null)}><X /></button>
            <button className="absolute left-3 top-1/2 border border-line bg-black p-3 hover:bg-f1red" aria-label="Previous image" onClick={(e) => { e.stopPropagation(); move(-1); }}><ChevronLeft /></button>
            <button className="absolute right-3 top-1/2 border border-line bg-black p-3 hover:bg-f1red" aria-label="Next image" onClick={(e) => { e.stopPropagation(); move(1); }}><ChevronRight /></button>
            <AnimatePresence mode="wait">
              <motion.div key={shots[open].id} initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: zoom ? 1.6 : 1 }} exit={{ opacity: 0, scale: 1.04 }} transition={{ duration: 0.3 }} onClick={(e) => { e.stopPropagation(); setZoom((z) => !z); }} className={`aspect-[4/3] max-h-[82vh] w-full max-w-4xl overflow-hidden border border-line ${zoom ? "cursor-zoom-out" : "cursor-zoom-in"}`}>
                <Scene cat={shots[open].cat} seed={shots[open].seed} />
              </motion.div>
            </AnimatePresence>
            <p className="absolute bottom-4 font-mono text-xs uppercase tracking-widest text-silver/70">{shots[open].cat} · {open + 1}/{shots.length} · click image to zoom</p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
