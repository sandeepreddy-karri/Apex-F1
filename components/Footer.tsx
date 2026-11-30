"use client";

import { ArrowUp, Camera, MessageCircle, Play, Rss } from "lucide-react";
import { motion } from "framer-motion";

const LINKS = [
  { label: "About Formula 1", href: "/#explained" },
  { label: "History", href: "/#history" },
  { label: "Teams", href: "/#teams" },
  { label: "Circuits", href: "/#circuits" },
  { label: "Race Calendar", href: "/#calendar" },
  { label: "Drivers", href: "/#drivers" },
];

export default function Footer() {
  return (
    <footer className="carbon relative overflow-hidden border-t border-line">
      <div className="absolute inset-x-0 top-0 h-1 bg-[repeating-linear-gradient(90deg,#fff_0_16px,#000_16px_32px)] opacity-70" />
      <div className="mx-auto grid max-w-[1500px] gap-12 px-5 py-20 md:grid-cols-[1.4fr_1fr_1fr] md:px-10">
        <div>
          <span className="clip-tag inline-block bg-f1red px-4 py-1 font-display text-4xl font-black italic">APEX</span>
          <p className="mt-5 max-w-sm text-silver/75">
            A love letter to Formula 1 — the speed, the engineering, the rivalries and the people who make milliseconds matter.
          </p>
          <div className="mt-6 flex gap-3" aria-label="Social media (placeholders)">
            {[Camera, MessageCircle, Play, Rss].map((Icon, i) => (
              <span
                key={i}
                title="Social link placeholder"
                aria-label="Social link placeholder"
                className="flex h-10 w-10 items-center justify-center border border-line text-silver/70"
              >
                <Icon size={18} />
              </span>
            ))}
          </div>
          <p className="mt-2 font-mono text-[0.6rem] uppercase tracking-widest text-silver/40">Social links are placeholders</p>
        </div>
        <nav aria-label="Footer">
          <p className="eyebrow mb-4">Quick links</p>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-3 md:grid-cols-1">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="font-display text-lg font-bold uppercase tracking-wide text-silver/80 hover:text-f1red">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex flex-col items-start justify-between gap-8">
          <div>
            <p className="eyebrow mb-4">Disclaimer</p>
            <p className="text-sm leading-relaxed text-silver/60">
              APEX is an independent fan experience. It is not affiliated with, endorsed by or connected to Formula 1, the FIA, or any
              Formula 1 team, driver or circuit. All trademarks belong to their respective owners. Illustrations are original; no
              official logos or photographs are used. Data labelled &ldquo;sample&rdquo; may be out of date.
            </p>
          </div>
          <motion.a
            href="#main"
            aria-label="Back to top"
            whileHover={{ y: -6 }}
            className="btn-ghost"
          >
            <motion.span animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 1.4 }}>
              <ArrowUp size={18} />
            </motion.span>
            Back to top
          </motion.a>
        </div>
      </div>
      <div className="border-t border-line py-5 text-center font-mono text-[0.65rem] uppercase tracking-[0.25em] text-silver/40">
        © APEX · Fan project · Not official
      </div>
    </footer>
  );
}
