"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Trophy, X } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { DRIVERS, type Driver } from "@/data/drivers";
import { useSound } from "@/lib/sound";

function Portrait({ d, big = false }: { d: Driver; big?: boolean }) {
  if (d.portrait) {
    return <Image src={d.portrait} alt={`Portrait of ${d.name}`} fill className="object-cover" sizes="400px" />;
  }
  // Stylised monogram portrait (no photographs used)
  return (
    <div className="absolute inset-0 overflow-hidden" style={{ background: `linear-gradient(160deg, ${d.color}55, #0b0b0e 70%)` }} role="img" aria-label={`Stylised portrait placeholder for ${d.name}`}>
      <span className="display absolute -right-4 -top-6 text-[14rem] leading-none text-white/[0.06]">{d.number}</span>
      <svg viewBox="0 0 200 240" className="absolute bottom-0 left-1/2 w-3/4 -translate-x-1/2" aria-hidden>
        <circle cx="100" cy="80" r="42" fill="#0b0b0e" stroke={d.color} strokeWidth="3" />
        <path d="M58 78 Q100 60 142 78 L142 92 Q100 84 58 92 Z" fill={d.color} opacity="0.85" />
        <path d="M20 240 Q30 150 100 140 Q170 150 180 240 Z" fill="#0b0b0e" stroke={d.color} strokeWidth="3" />
      </svg>
      {big && <p className="absolute bottom-3 left-3 font-mono text-[0.55rem] uppercase tracking-widest text-silver/50">Placeholder portrait</p>}
    </div>
  );
}

export default function Drivers() {
  const [open, setOpen] = useState<Driver | null>(null);
  const { click } = useSound();

  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", esc);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", esc);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <section id="drivers" className="carbon relative px-5 py-28 md:px-10">
      <div className="mx-auto max-w-[1500px]">
        <SectionHeading eyebrow="04 — Drivers" title="The people behind the speed" kicker="Seven names that shaped Formula 1. Select a card to open the full profile." />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {DRIVERS.map((d, i) => (
            <motion.button
              key={d.slug}
              layoutId={`card-${d.slug}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: (i % 4) * 0.08 }}
              onClick={() => {
                setOpen(d);
                click();
              }}
              className="group panel relative aspect-[3/4] overflow-hidden text-left"
              aria-label={`Open profile: ${d.name}`}
            >
              <Portrait d={d} />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="font-mono text-[0.6rem] uppercase tracking-widest" style={{ color: d.color }}>
                  {d.nation} · {d.years}
                </p>
                <h3 className="display mt-1 text-3xl">{d.name}</h3>
                <p className="mt-2 flex items-center gap-2 text-sm text-silver/80">
                  <Trophy size={14} className="text-f1red" /> {d.titles} World {d.titles === 1 ? "title" : "titles"}
                </p>
              </div>
              <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100" style={{ background: d.color }} />
            </motion.button>
          ))}
        </div>
        <p className="mt-6 text-xs text-silver/50">To add a driver, append an entry in <code className="font-mono">data/drivers.ts</code>.</p>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)}>
            <motion.div
              layoutId={`card-${open.slug}`}
              role="dialog"
              aria-modal="true"
              aria-label={open.name}
              onClick={(e) => e.stopPropagation()}
              className="carbon relative grid max-h-[92vh] w-full max-w-5xl overflow-y-auto border border-line md:grid-cols-[0.8fr_1.2fr]"
            >
              <div className="relative min-h-[260px] md:min-h-full">
                <Portrait d={open} big />
              </div>
              <div className="p-6 md:p-10">
                <button onClick={() => setOpen(null)} aria-label="Close profile" className="absolute right-3 top-3 border border-line bg-black/60 p-2 hover:bg-f1red">
                  <X size={18} />
                </button>
                <p className="font-mono text-xs uppercase tracking-widest" style={{ color: open.color }}>
                  {open.nation} · {open.years}
                </p>
                <h3 className="display mt-2 text-5xl md:text-6xl">{open.name}</h3>
                <p className="mt-4 text-silver/85">{open.bio}</p>

                <div className="mt-6 grid gap-6 sm:grid-cols-2">
                  <div>
                    <p className="eyebrow mb-2">Championships</p>
                    <p className="display text-5xl">{open.titles}</p>
                    <p className="text-sm text-silver/70">{open.titleYears}</p>
                  </div>
                  <div>
                    <p className="eyebrow mb-2">Teams</p>
                    <ul className="flex flex-wrap gap-2">
                      {open.teams.map((t) => (
                        <li key={t} className="border border-line px-2 py-1 font-mono text-[0.65rem] uppercase tracking-widest">{t}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="mt-6">
                  <p className="eyebrow mb-2">Career highlights</p>
                  <ul className="space-y-1 text-silver/85">
                    {open.highlights.map((h) => <li key={h}>— {h}</li>)}
                  </ul>
                </div>
                <div className="mt-6">
                  <p className="eyebrow mb-2">Memorable moments</p>
                  <ul className="space-y-2 text-silver/85">
                    {open.moments.map((h) => <li key={h} className="border-l-2 pl-3" style={{ borderColor: open.color }}>{h}</li>)}
                  </ul>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
