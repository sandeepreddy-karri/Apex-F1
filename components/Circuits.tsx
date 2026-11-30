"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Flag, MapPin, Ruler, CornerUpRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import TrackMap from "./TrackMap";
import { CIRCUITS } from "@/data/circuits";
import { useSound } from "@/lib/sound";

export default function Circuits() {
  const [id, setId] = useState(CIRCUITS[0].id);
  const c = CIRCUITS.find((x) => x.id === id)!;
  const { click } = useSound();

  return (
    <section id="circuits" className="relative overflow-hidden px-5 py-28 md:px-10">
      <motion.div key={c.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }} className="absolute inset-0" style={{ background: `radial-gradient(ellipse at 70% 40%, ${c.hue}30, transparent 60%), linear-gradient(180deg,#07070a,#0c0c11)` }} aria-hidden />
      <div className="relative mx-auto max-w-[1500px]">
        <SectionHeading eyebrow="06 — Circuits" title="The world is our circuit" kicker="Choose a circuit to trace its layout and explore what makes it special. Layouts are stylised illustrations, not to scale." />

        <div className="mt-12 grid gap-8 lg:grid-cols-[260px_1fr]">
          <ul className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible" role="tablist" aria-label="Circuits" aria-orientation="vertical">
            {CIRCUITS.map((x) => (
              <li key={x.id} className="shrink-0">
                <button
                  role="tab"
                  aria-selected={x.id === id}
                  onClick={() => {
                    setId(x.id);
                    click();
                  }}
                  className={`group relative flex w-full items-center gap-3 px-4 py-3 text-left transition-colors ${x.id === id ? "bg-white/10" : "hover:bg-white/5"}`}
                >
                  <span className="h-6 w-1 transition-all" style={{ background: x.hue, opacity: x.id === id ? 1 : 0.35 }} />
                  <span>
                    <span className="display block text-xl">{x.short}</span>
                    <span className="font-mono text-[0.6rem] uppercase tracking-widest text-silver/60">{x.country}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>

          <div className="grid gap-6 xl:grid-cols-[1.3fr_1fr]">
            <div className="panel aspect-[400/260] p-4">
              <TrackMap path={c.path} color={c.hue} label={`Stylised layout of ${c.name}`} />
            </div>
            <AnimatePresence mode="wait">
              <motion.div key={c.id} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.35 }}>
                <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest" style={{ color: c.hue }}>
                  <MapPin size={14} /> {c.place}, {c.country}
                </p>
                <h3 className="display mt-2 text-4xl md:text-5xl">{c.name}</h3>
                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="panel p-4">
                    <Ruler size={16} className="text-f1red" />
                    <p className="display mt-2 text-3xl">{c.length}</p>
                    <p className="font-mono text-[0.6rem] uppercase tracking-widest text-silver/60">Lap length</p>
                  </div>
                  <div className="panel p-4">
                    <CornerUpRight size={16} className="text-f1red" />
                    <p className="display mt-2 text-3xl">{c.corners}</p>
                    <p className="font-mono text-[0.6rem] uppercase tracking-widest text-silver/60">Corners</p>
                  </div>
                </div>
                <p className="mt-5 text-silver/85">{c.character}</p>
                <ul className="mt-4 space-y-2 text-silver/80">
                  {c.highlights.map((h) => (
                    <li key={h} className="flex gap-2">
                      <Flag size={14} className="mt-1.5 shrink-0" style={{ color: c.hue }} />
                      {h}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-xs text-silver/45">Lap length and corner counts can change when layouts are revised.</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
