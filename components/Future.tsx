"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Atom, BrainCircuit, Fuel, MapPinned, Shield, Wind, Zap, Cpu } from "lucide-react";
import SectionHeading from "./SectionHeading";

type Status = "confirmed" | "speculative";
const ITEMS: { icon: typeof Zap; t: string; d: string; s: Status }[] = [
  { icon: Zap, t: "New power units (2026)", d: "Regulations for 2026 raise the electrical share of power significantly and remove the MGU-H.", s: "confirmed" },
  { icon: Fuel, t: "Sustainable fuels", d: "Fuel for the 2026 rules is specified as fully sustainable, made from non-fossil sources.", s: "confirmed" },
  { icon: Wind, t: "Active aerodynamics", d: "The 2026 cars use movable front and rear wing elements to switch between high-downforce and low-drag modes.", s: "confirmed" },
  { icon: Shield, t: "Driver safety", d: "Safety evolves continually, from the halo to stronger crash structures and improved medical response.", s: "confirmed" },
  { icon: BrainCircuit, t: "AI & data analytics", d: "Teams already use machine learning for analysis. Wider use in simulation and strategy is a trend, not a rule.", s: "speculative" },
  { icon: Cpu, t: "Advanced simulation", d: "Better digital twins and simulators may shorten development cycles in the years ahead.", s: "speculative" },
  { icon: Atom, t: "Further electrification", d: "Future rules beyond the current cycle are under discussion and nothing beyond published regulations is confirmed.", s: "speculative" },
  { icon: MapPinned, t: "New circuits & formats", d: "The calendar keeps evolving with new venues and street races, but future additions depend on contracts and decisions.", s: "speculative" },
];

export default function Future() {
  const [filter, setFilter] = useState<"all" | Status>("all");
  const items = ITEMS.filter((i) => filter === "all" || i.s === filter);
  return (
    <section id="future" className="relative overflow-hidden px-5 py-28 md:px-10">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(56,245,208,0.14),transparent_55%),radial-gradient(ellipse_at_10%_90%,rgba(225,6,0,0.18),transparent_55%)]" aria-hidden />
      <div className="relative mx-auto max-w-[1500px]">
        <SectionHeading eyebrow="10 — The Future" title="The next era of speed" kicker="Some of what's coming is written into the rulebook. Some is only a direction of travel — we label which is which." />
        <div className="mt-8 flex gap-2" role="group" aria-label="Filter by certainty">
          {(["all", "confirmed", "speculative"] as const).map((f) => (
            <button key={f} aria-pressed={filter === f} onClick={() => setFilter(f)} className={`px-4 py-2 font-mono text-[0.7rem] uppercase tracking-widest ${filter === f ? "bg-f1red" : "border border-line text-silver/70 hover:border-white/40"}`}>
              {f}
            </button>
          ))}
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it, i) => (
            <motion.article key={it.t} layout initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 4) * 0.07 }} whileHover={{ y: -8 }} className="panel group relative overflow-hidden p-6">
              <it.icon className={it.s === "confirmed" ? "text-neon" : "text-amber-300"} />
              <span className={`mt-4 inline-block px-2 py-0.5 font-mono text-[0.6rem] uppercase tracking-widest ${it.s === "confirmed" ? "bg-neon/20 text-neon" : "bg-amber-400/20 text-amber-300"}`}>
                {it.s === "confirmed" ? "In the regulations" : "Speculative"}
              </span>
              <h3 className="display mt-3 text-2xl">{it.t}</h3>
              <p className="mt-2 text-sm text-silver/80">{it.d}</p>
            </motion.article>
          ))}
        </div>
        <p className="mt-6 text-xs text-silver/50">&ldquo;Speculative&rdquo; items are possibilities and trends, not confirmed Formula 1 regulations.</p>
      </div>
    </section>
  );
}
