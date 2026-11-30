"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, ChevronLeft, ChevronRight, Radio } from "lucide-react";
import SectionHeading from "./SectionHeading";
import TrackMap from "./TrackMap";
import { loadCalendar, type CalendarResult } from "@/lib/calendar";
import { CIRCUITS, GENERIC_PATH } from "@/data/circuits";
import { useSound } from "@/lib/sound";

const REGIONS = ["All", "Europe", "Asia", "Middle East", "Americas", "Oceania", "Africa"] as const;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function useNow() {
  const [now, setNow] = useState(0); // 0 until mounted (avoids prerender time dependence)
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  return now;
}

function countdown(target: number | null, now: number) {
  if (!target || !now) return null;
  const diff = Math.max(0, target - now);
  return {
    d: Math.floor(diff / 86400000),
    h: Math.floor(diff / 3600000) % 24,
    m: Math.floor(diff / 60000) % 60,
    s: Math.floor(diff / 1000) % 60,
  };
}

const fmt = (iso: string, opts: Intl.DateTimeFormatOptions, tz?: string) =>
  new Intl.DateTimeFormat(undefined, { ...opts, ...(tz && tz !== "UTC" ? { timeZone: tz } : {}) }).format(new Date(iso));

export default function Calendar() {
  const [data, setData] = useState<CalendarResult | null>(null);
  const [region, setRegion] = useState<(typeof REGIONS)[number]>("All");
  const [month, setMonth] = useState<number | null>(null);
  const [open, setOpen] = useState<number | null>(null);
  const { click } = useSound();

  useEffect(() => {
    let alive = true;
    loadCalendar().then((r) => alive && setData(r));
    return () => {
      alive = false;
    };
  }, []);

  const now = useNow();
  const upcoming = useMemo(() => (data && now ? data.races.filter((r) => new Date(r.date).getTime() > now) : []), [data, now]);
  const next = upcoming[0] ?? null;
  const cd = countdown(next ? new Date(next.date).getTime() : null, now);

  const filtered = useMemo(() => {
    if (!data) return [];
    return data.races.filter((r) => (region === "All" || r.region === region) && (month === null || new Date(r.date).getMonth() === month));
  }, [data, region, month]);

  const monthsWithRaces = useMemo(() => new Set((data?.races ?? []).map((r) => new Date(r.date).getMonth())), [data]);
  const stepMonth = (dir: 1 | -1) => {
    const base = month ?? (dir === 1 ? -1 : 12);
    for (let i = 1; i <= 12; i++) {
      const m = base + dir * i;
      if (m >= 0 && m <= 11 && monthsWithRaces.has(m)) return setMonth(m);
    }
  };

  const pathFor = (id?: string) => CIRCUITS.find((c) => c.id === id)?.path ?? GENERIC_PATH;

  return (
    <section id="calendar" className="carbon relative px-5 py-28 md:px-10">
      <div className="mx-auto max-w-[1500px]">
        <SectionHeading eyebrow="07 — Race Calendar" title="The next lights out" kicker="A premium race calendar with a live countdown, circuit previews and local session times." />

        {/* Data honesty banner */}
        <div role="status" className={`mt-6 flex items-start gap-3 border p-3 text-sm ${data?.source === "sample" ? "border-amber-500/50 bg-amber-500/10 text-amber-200" : "border-neon/40 bg-neon/10 text-neon"}`}>
          {data?.source === "sample" ? <AlertTriangle size={18} className="mt-0.5 shrink-0" /> : <Radio size={18} className="mt-0.5 shrink-0" />}
          <span>{data ? data.note : "Loading calendar…"}</span>
        </div>

        {/* Next race hero */}
        {data && now > 0 && (
          <div className="panel relative mt-8 grid gap-8 overflow-hidden p-6 md:p-10 lg:grid-cols-[1.2fr_1fr]">
            {next ? (
              <>
                <div>
                  <p className="eyebrow">Next · Round {next.round}</p>
                  <h3 className="display mt-3 text-[clamp(2.4rem,6vw,5rem)]">{next.name}</h3>
                  <p className="mt-3 text-lg text-silver/85">
                    {next.circuit} — {next.locality}, {next.country}
                  </p>
                  <p className="mt-1 font-mono text-sm text-silver/60">
                    {fmt(next.date, { weekday: "long", day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit", timeZoneName: "short" })}
                  </p>
                  {cd && (
                    <div className="mt-8 flex gap-3" role="timer" aria-label="Countdown to next race">
                      {([["Days", cd.d], ["Hrs", cd.h], ["Min", cd.m], ["Sec", cd.s]] as const).map(([l, v]) => (
                        <div key={l} className="min-w-[4.2rem] border border-line bg-black/40 px-3 py-3 text-center">
                          <p className="display text-4xl tabular-nums md:text-5xl">{String(v).padStart(2, "0")}</p>
                          <p className="font-mono text-[0.55rem] uppercase tracking-widest text-silver/60">{l}</p>
                        </div>
                      ))}
                    </div>
                  )}
                  {data.source === "sample" && <p className="mt-3 text-xs text-amber-300/80">Counting down to a sample date — not an official race time.</p>}
                </div>
                <div className="aspect-[400/260]">
                  <TrackMap path={pathFor(next.circuitId)} label={`Circuit preview for ${next.circuit}`} />
                </div>
              </>
            ) : (
              <p className="col-span-full text-silver/80">No upcoming races in this data set. Check back when the next season&apos;s schedule is published.</p>
            )}
          </div>
        )}

        {/* Filters */}
        <div className="mt-10 flex flex-wrap items-center gap-6">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by region">
            {REGIONS.map((r) => (
              <button key={r} aria-pressed={region === r} onClick={() => { setRegion(r); click(); }} className={`px-3 py-2 font-mono text-[0.65rem] uppercase tracking-widest ${region === r ? "bg-f1red text-white" : "border border-line text-silver/70 hover:border-white/40"}`}>
                {r}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-1" role="group" aria-label="Filter by month">
            <button aria-label="Previous month with races" onClick={() => stepMonth(-1)} className="border border-line p-2 hover:bg-white/10"><ChevronLeft size={16} /></button>
            <button onClick={() => setMonth(null)} aria-pressed={month === null} className={`px-3 py-2 font-mono text-[0.65rem] uppercase tracking-widest ${month === null ? "bg-white text-black" : "border border-line text-silver/70"}`}>All months</button>
            <span className="min-w-14 text-center font-display text-xl font-bold uppercase">{month === null ? "" : MONTHS[month]}</span>
            <button aria-label="Next month with races" onClick={() => stepMonth(1)} className="border border-line p-2 hover:bg-white/10"><ChevronRight size={16} /></button>
          </div>
        </div>

        {/* Race list */}
        <ul className="mt-6 divide-y divide-line border-y border-line">
          {filtered.length === 0 && <li className="p-6 text-silver/60">No races match these filters.</li>}
          {filtered.map((r) => {
            const isOpen = open === r.round;
            const past = now > 0 && new Date(r.date).getTime() < now;
            return (
              <li key={r.round}>
                <button onClick={() => { setOpen(isOpen ? null : r.round); click(); }} aria-expanded={isOpen} className={`group grid w-full grid-cols-[3rem_1fr_auto] items-center gap-4 px-2 py-5 text-left hover:bg-white/[0.03] md:grid-cols-[4rem_1fr_1fr_auto] md:px-6 ${past ? "opacity-50" : ""}`}>
                  <span className="display text-3xl text-f1red">{String(r.round).padStart(2, "0")}</span>
                  <span>
                    <span className="display block text-2xl md:text-3xl">{r.name}</span>
                    <span className="font-mono text-[0.65rem] uppercase tracking-widest text-silver/60">{r.locality}, {r.country}</span>
                  </span>
                  <span className="hidden font-mono text-xs uppercase tracking-widest text-silver/70 md:block">{r.region}</span>
                  <span className="text-right">
                    <span className="display block text-2xl">{fmt(r.date, { day: "2-digit", month: "short" })}</span>
                    <span className="font-mono text-[0.6rem] uppercase text-silver/60">{fmt(r.date, { year: "numeric" })}</span>
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                      <div className="grid gap-8 px-2 pb-8 pt-2 md:grid-cols-[1fr_1fr] md:px-6">
                        <div>
                          <p className="eyebrow mb-3">Weekend schedule · your local time</p>
                          <ul className="space-y-2">
                            {r.sessions?.map((s) => (
                              <li key={s.name} className="flex items-center justify-between border-b border-line pb-2">
                                <span className="font-display text-lg font-bold uppercase">{s.name}</span>
                                <span className="font-mono text-xs text-silver/80">{fmt(s.start, { weekday: "short", hour: "2-digit", minute: "2-digit", timeZoneName: "short" })}</span>
                              </li>
                            ))}
                          </ul>
                          {r.tz !== "UTC" && (
                            <p className="mt-3 font-mono text-xs text-silver/55">
                              Local at venue ({r.tz}): {fmt(r.date, { hour: "2-digit", minute: "2-digit", timeZoneName: "short" }, r.tz)}
                            </p>
                          )}
                        </div>
                        <div className="aspect-[400/260] max-h-64">
                          <TrackMap path={pathFor(r.circuitId)} label={`Circuit preview for ${r.circuit}`} />
                          <p className="mt-1 text-center font-mono text-[0.55rem] uppercase tracking-widest text-silver/40">
                            {CIRCUITS.some((c) => c.id === r.circuitId) ? "Stylised layout" : "Generic outline — layout not illustrated"}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
