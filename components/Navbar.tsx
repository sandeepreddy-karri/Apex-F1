"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, X, Volume2, VolumeX } from "lucide-react";
import { useSound } from "@/lib/sound";

export const NAV = [
  { label: "Home", href: "#home" },
  { label: "The Cars", href: "#cars" },
  { label: "F1 Explained", href: "#explained" },
  { label: "History", href: "#history" },
  { label: "Drivers", href: "#drivers" },
  { label: "Teams", href: "#teams" },
  { label: "Race Calendar", href: "#calendar" },
  { label: "Circuits", href: "#circuits" },
  { label: "Technology", href: "#technology" },
  { label: "Future of F1", href: "#future" },
];

export default function Navbar() {
  const [compact, setCompact] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");
  const { enabled, toggle, click } = useSound();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = NAV.map((n) => n.href.slice(1));
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive("#" + e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => {
      window.removeEventListener("keydown", esc);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          compact ? "border-b border-line bg-bg/85 py-2 backdrop-blur-md" : "bg-gradient-to-b from-black/70 to-transparent py-5"
        }`}
      >
        <nav aria-label="Primary" className="mx-auto flex max-w-[1500px] items-center justify-between px-5 md:px-10">
          <a href="#home" className="flex items-center gap-2" aria-label="APEX — back to top">
            <span className="clip-tag bg-f1red px-3 py-1 font-display text-2xl font-black italic tracking-tight">APEX</span>
            <span
              className={`hidden font-mono text-[0.6rem] uppercase tracking-[0.25em] text-silver/70 transition-all sm:block ${
                compact ? "w-0 overflow-hidden opacity-0" : "w-auto opacity-100"
              }`}
            >
              Fan experience
            </span>
          </a>

          <ul className="hidden items-center gap-1 xl:flex">
            {NAV.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  onClick={click}
                  aria-current={active === n.href ? "true" : undefined}
                  className={`relative px-3 py-2 font-display text-[0.95rem] font-bold uppercase tracking-wider transition-colors hover:text-white ${
                    active === n.href ? "text-white" : "text-silver/70"
                  }`}
                >
                  {n.label}
                  {active === n.href && (
                    <motion.span layoutId="nav-underline" className="absolute inset-x-3 -bottom-0.5 h-0.5 bg-f1red" />
                  )}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <button
              onClick={toggle}
              aria-pressed={enabled}
              aria-label={enabled ? "Turn sound off" : "Turn sound on"}
              className="flex items-center gap-2 border border-line bg-black/40 px-3 py-2 font-mono text-[0.65rem] uppercase tracking-widest text-silver hover:border-white/40"
            >
              {enabled ? <Volume2 size={16} className="text-neon" /> : <VolumeX size={16} />}
              <span className="hidden sm:inline">Sound {enabled ? "on" : "off"}</span>
            </button>
            <button
              className="border border-line bg-black/40 p-2 xl:hidden"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              <Menu size={22} />
            </button>
          </div>
        </nav>
        <motion.div style={{ scaleX: progress }} className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-f1red" />
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.5, ease: [0.7, 0, 0.2, 1] }}
            className="carbon fixed inset-0 z-[60] flex flex-col px-6 py-6"
          >
            <div className="flex items-center justify-between">
              <span className="clip-tag bg-f1red px-3 py-1 font-display text-2xl font-black italic">APEX</span>
              <button onClick={() => setOpen(false)} aria-label="Close menu" className="border border-line p-2">
                <X size={22} />
              </button>
            </div>
            <ul className="mt-8 flex flex-1 flex-col justify-center gap-1 overflow-y-auto">
              {NAV.map((n, i) => (
                <motion.li
                  key={n.href}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + i * 0.04 }}
                >
                  <a
                    href={n.href}
                    onClick={() => setOpen(false)}
                    className="display flex items-baseline gap-4 py-1 text-[clamp(2rem,9vw,3.4rem)] hover:text-f1red"
                  >
                    <span className="font-mono text-xs text-f1red">{String(i + 1).padStart(2, "0")}</span>
                    {n.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
