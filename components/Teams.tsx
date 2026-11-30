"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import SectionHeading from "./SectionHeading";
import CarSVG from "./CarSVG";
import { TEAMS, TEAMS_META } from "@/data/teams";
import { useSound } from "@/lib/sound";

export default function Teams() {
  const [open, setOpen] = useState<string | null>(TEAMS[0].slug);
  const { click } = useSound();
  const count = TEAMS.length;
  return (
    <section id="teams" className="relative px-5 py-28 md:px-10">
      <div className="mx-auto max-w-[1500px]">
        <SectionHeading
          eyebrow={`05 — Teams · ${TEAMS_META.season} grid`}
          title={`${count} teams. One grid. Millions of dreams.`}
          kicker="Expand a team to see its drivers, story and car. Team colours light up each panel."
        />
        <p className="mt-4 inline-block border border-line bg-white/5 px-3 py-2 font-mono text-[0.65rem] uppercase tracking-widest text-silver/70">
          {TEAMS_META.asOf}
        </p>

        <ul className="mt-12 divide-y divide-line border-y border-line">
          {TEAMS.map((t) => {
            const isOpen = open === t.slug;
            return (
              <li key={t.slug} style={{ ["--tc" as string]: t.color }}>
                <button
                  onClick={() => {
                    setOpen(isOpen ? null : t.slug);
                    click();
                  }}
                  aria-expanded={isOpen}
                  aria-controls={`team-${t.slug}`}
                  className="group relative flex w-full items-center gap-4 px-2 py-5 text-left transition-colors hover:bg-white/[0.03] md:gap-8 md:px-6"
                >
                  <span className="absolute inset-y-0 left-0 w-1 origin-top scale-y-0 transition-transform group-hover:scale-y-100" style={{ background: t.color, transform: isOpen ? "scaleY(1)" : undefined }} />
                  <span className="clip-tag flex h-10 w-16 shrink-0 items-center justify-center font-display text-lg font-black text-black" style={{ background: t.color }} aria-hidden>
                    {t.short}
                  </span>
                  <span className="display flex-1 text-[clamp(1.5rem,4vw,3rem)]">{t.name}</span>
                  <span className="hidden font-mono text-xs uppercase tracking-widest text-silver/60 md:block">{t.drivers.join(" · ")}</span>
                  <ChevronDown className={`shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`team-${t.slug}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="grid gap-8 px-2 pb-10 pt-2 md:grid-cols-[1.2fr_1fr] md:px-6" style={{ background: `linear-gradient(90deg, ${t.color}14, transparent 60%)` }}>
                        <div>
                          <CarSVG color={t.color} className="w-full max-w-xl" />
                          <p className="mt-1 font-mono text-[0.55rem] uppercase tracking-widest text-silver/40">Illustration in team colours · not the official livery</p>
                        </div>
                        <div>
                          <p className="text-silver/85">{t.intro}</p>
                          <dl className="mt-5 grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <dt className="eyebrow !text-silver/50">Base</dt>
                              <dd>{t.base}</dd>
                            </div>
                            <div>
                              <dt className="eyebrow !text-silver/50">Drivers</dt>
                              <dd>{t.drivers.join(", ")}</dd>
                            </div>
                          </dl>
                          <ul className="mt-5 space-y-2 text-silver/80">
                            {t.history.map((h) => (
                              <li key={h} className="border-l-2 pl-3" style={{ borderColor: t.color }}>{h}</li>
                            ))}
                          </ul>
                          <Link href={`/teams/${t.slug}`} className="btn-ghost mt-6">
                            Full team profile <ArrowUpRight size={16} />
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
        <p className="mt-6 text-xs text-silver/50">
          Rosters live in <code className="font-mono">data/teams.ts</code> so they can be updated each season. Logos are not used.
        </p>
      </div>
    </section>
  );
}
