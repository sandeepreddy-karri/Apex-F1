"use client";

import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { ERA_LABEL, HISTORY, type Era } from "@/data/history";
import { useSound } from "@/lib/sound";

// Old-to-modern visual transition: each era gets its own colour treatment.
const TONE: Record<Era, { filter: string; accent: string; bg: string }> = {
  golden: { filter: "grayscale(1) sepia(0.5)", accent: "#d9c9a3", bg: "linear-gradient(135deg,#2a2418,#0c0b09)" },
  wings: { filter: "sepia(0.55) saturate(1.4) hue-rotate(-12deg)", accent: "#ff9a3c", bg: "linear-gradient(135deg,#2b1a0b,#0c0907)" },
  turbo: { filter: "saturate(1.3) contrast(1.1)", accent: "#ff4d6d", bg: "linear-gradient(135deg,#2a0f1a,#0a0709)" },
  modern: { filter: "none", accent: "#e10600", bg: "linear-gradient(135deg,#1c1013,#08080a)" },
  hybrid: { filter: "saturate(1.2)", accent: "#38f5d0", bg: "linear-gradient(135deg,#08201e,#06090a)" },
};

export default function History() {
  const sorted = useMemo(() => [...HISTORY].sort((a, b) => a.year - b.year), []);
  const [idx, setIdx] = useState(0);
  const m = sorted[idx];
  const tone = TONE[m.era];
  const railRef = useRef<HTMLDivElement>(null);
  const { click } = useSound();

  const go = (i: number) => {
    setIdx(i);
    click();
    const el = railRef.current?.children[i] as HTMLElement | undefined;
    el?.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  };

  return (
    <section id="history" className="relative overflow-hidden px-5 py-28 md:px-10">
      <motion.div
        key={m.era}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="absolute inset-0 -z-0"
        style={{ background: tone.bg }}
        aria-hidden
      />
      <div className="relative z-10 mx-auto max-w-[1500px]">
        <SectionHeading eyebrow="03 — History" title="Legends are never forgotten" kicker="Travel through time. Pick a year and watch the sport evolve from the 1950s to today." />

        <div className="mt-14 grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={m.year}
                initial={{ opacity: 0, x: 40, filter: "blur(8px)" }}
                animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, x: -40, filter: "blur(8px)" }}
                transition={{ duration: 0.45 }}
              >
                <p className="font-mono text-xs uppercase tracking-[0.3em]" style={{ color: tone.accent }}>
                  {ERA_LABEL[m.era]}
                </p>
                <p className="display mt-2 text-[clamp(6rem,20vw,16rem)] leading-[0.8] text-transparent" style={{ WebkitTextStroke: `2px ${tone.accent}` }}>
                  {m.year}
                </p>
                <h3 className="display mt-6 text-4xl md:text-5xl">{m.title}</h3>
                <p className="mt-4 max-w-xl text-lg text-silver/85">{m.text}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {m.tags.map((t) => (
                    <span key={t} className="clip-tag px-3 py-1 font-mono text-[0.65rem] uppercase tracking-widest text-black" style={{ background: tone.accent }}>
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Illustrated era "photograph" — generated art, graded per era */}
          <div className="panel relative aspect-[4/3] overflow-hidden" style={{ filter: tone.filter, transition: "filter 0.8s" }}>
            <svg viewBox="0 0 400 300" className="h-full w-full" role="img" aria-label={`Illustration for ${m.title}, ${m.year}`}>
              <rect width="400" height="300" fill="#15151a" />
              <circle cx="300" cy="90" r="50" fill={tone.accent} opacity="0.25" />
              <path d="M0 220 L400 190 L400 300 L0 300 Z" fill="#0b0b0e" />
              <path d="M0 232 L400 202" stroke="#fff" strokeWidth="2" strokeDasharray="22 18" opacity="0.5" />
              <g transform={`translate(${60 + (idx % 4) * 8} ${150 - (idx % 3) * 4})`}>
                <rect x="0" y="40" width="190" height="22" rx="8" fill={tone.accent} />
                <path d="M30 40 L60 18 L110 18 L150 40 Z" fill={tone.accent} opacity="0.85" />
                <circle cx="40" cy="66" r="17" fill="#000" stroke="#444" strokeWidth="3" />
                <circle cx="150" cy="66" r="17" fill="#000" stroke="#444" strokeWidth="3" />
              </g>
              <text x="20" y="40" fontFamily="Impact, sans-serif" fontSize="36" fill="#fff" opacity="0.9">{m.year}</text>
            </svg>
            <p className="absolute bottom-2 right-3 font-mono text-[0.55rem] uppercase tracking-widest text-silver/60">Illustration · not a photograph</p>
          </div>
        </div>

        {/* Year navigation */}
        <div className="mt-14">
          <div ref={railRef} className="no-scrollbar flex gap-2 overflow-x-auto pb-4" role="tablist" aria-label="Years">
            {sorted.map((s, i) => (
              <button
                key={s.year}
                role="tab"
                aria-selected={i === idx}
                onClick={() => go(i)}
                className="group relative shrink-0 px-5 py-3 text-left"
              >
                <span className={`display block text-3xl transition-colors ${i === idx ? "text-white" : "text-silver/50 group-hover:text-white"}`}>{s.year}</span>
                <span className="block h-1 w-full bg-white/10">
                  {i === idx && <motion.span layoutId="year-bar" className="block h-full" style={{ background: tone.accent }} />}
                </span>
              </button>
            ))}
          </div>
          <div className="flex items-center justify-between">
            <button className="btn-ghost" onClick={() => go(Math.max(0, idx - 1))} disabled={idx === 0}>
              ← Earlier
            </button>
            <span className="font-mono text-xs text-silver/60">
              {idx + 1} / {sorted.length}
            </span>
            <button className="btn-ghost" onClick={() => go(Math.min(sorted.length - 1, idx + 1))} disabled={idx === sorted.length - 1}>
              Later →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
