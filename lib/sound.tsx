"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";

type SoundApi = {
  enabled: boolean;
  toggle: () => void;
  rev: () => void;
  click: () => void;
  engineSet: (speed01: number) => void;
  engineStop: () => void;
};

const noop = () => {};
const Ctx = createContext<SoundApi>({
  enabled: false,
  toggle: noop,
  rev: noop,
  click: noop,
  engineSet: noop,
  engineStop: noop,
});

export const useSound = () => useContext(Ctx);

const KEY = "apex-sound";

export function SoundProvider({ children }: { children: React.ReactNode }) {
  const [enabled, setEnabled] = useState(false); // OFF by default; no autoplay
  const ctxRef = useRef<AudioContext | null>(null);
  const ambienceRef = useRef<{ src: AudioBufferSourceNode; gain: GainNode } | null>(null);
  const engineRef = useRef<{ osc: OscillatorNode; osc2: OscillatorNode; gain: GainNode; filter: BiquadFilterNode } | null>(null);
  const enabledRef = useRef(false);
  useEffect(() => {
    enabledRef.current = enabled;
  }, [enabled]);

  const ensure = useCallback(() => {
    if (typeof window === "undefined") return null;
    if (!ctxRef.current) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AC) return null;
      ctxRef.current = new AC();
    }
    if (ctxRef.current.state === "suspended") void ctxRef.current.resume();
    return ctxRef.current;
  }, []);

  const startAmbience = useCallback(() => {
    const ctx = ensure();
    if (!ctx || ambienceRef.current) return;
    const len = ctx.sampleRate * 2;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02; // brown-ish noise: distant crowd / pit lane hum
      d[i] = last * 3.5;
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 500;
    const gain = ctx.createGain();
    gain.gain.value = 0;
    gain.gain.linearRampToValueAtTime(0.12, ctx.currentTime + 1.5);
    src.connect(filter).connect(gain).connect(ctx.destination);
    src.start();
    ambienceRef.current = { src, gain };
  }, [ensure]);

  const stopAmbience = useCallback(() => {
    const a = ambienceRef.current;
    const ctx = ctxRef.current;
    if (!a || !ctx) return;
    a.gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.3);
    setTimeout(() => a.src.stop(), 400);
    ambienceRef.current = null;
  }, []);

  const engineStop = useCallback(() => {
    const e = engineRef.current;
    const ctx = ctxRef.current;
    if (!e || !ctx) return;
    e.gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.2);
    setTimeout(() => {
      e.osc.stop();
      e.osc2.stop();
    }, 300);
    engineRef.current = null;
  }, []);

  const toggle = useCallback(() => {
    setEnabled((v) => {
      const next = !v;
      try { localStorage.setItem(KEY, next ? "on" : "off"); } catch {}
      if (next) {
        startAmbience();
      } else {
        stopAmbience();
        engineStop();
      }
      return next;
    });
  }, [startAmbience, stopAmbience, engineStop]);

  // Restore preference: only applies once the user interacts (browser autoplay rules).
  useEffect(() => {
    let pref: string | null = null;
    try { pref = localStorage.getItem(KEY); } catch {}
    if (pref !== "on") return;
    const restore = () => {
      setEnabled(true);
      startAmbience();
      window.removeEventListener("pointerdown", restore);
      window.removeEventListener("keydown", restore);
    };
    window.addEventListener("pointerdown", restore, { once: true });
    window.addEventListener("keydown", restore, { once: true });
    return () => {
      window.removeEventListener("pointerdown", restore);
      window.removeEventListener("keydown", restore);
    };
  }, [startAmbience]);

  const rev = useCallback(() => {
    if (!enabledRef.current) return;
    const ctx = ensure();
    if (!ctx) return;
    const t = ctx.currentTime;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(900, t);
    filter.frequency.linearRampToValueAtTime(3200, t + 1.1);
    filter.frequency.linearRampToValueAtTime(900, t + 2.2);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.14, t + 0.15);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 2.3);
    [1, 2].forEach((mult, i) => {
      const o = ctx.createOscillator();
      o.type = i ? "square" : "sawtooth";
      o.frequency.setValueAtTime(90 * mult, t);
      o.frequency.exponentialRampToValueAtTime(520 * mult, t + 1.1);
      o.frequency.exponentialRampToValueAtTime(110 * mult, t + 2.2);
      const g = ctx.createGain();
      g.gain.value = i ? 0.35 : 1;
      o.connect(g).connect(filter);
      o.start(t);
      o.stop(t + 2.4);
    });
    filter.connect(gain).connect(ctx.destination);
  }, [ensure]);

  const click = useCallback(() => {
    if (!enabledRef.current) return;
    const ctx = ensure();
    if (!ctx) return;
    const t = ctx.currentTime;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "triangle";
    o.frequency.setValueAtTime(520, t);
    o.frequency.exponentialRampToValueAtTime(220, t + 0.09);
    g.gain.setValueAtTime(0.05, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
    o.connect(g).connect(ctx.destination);
    o.start(t);
    o.stop(t + 0.13);
  }, [ensure]);

  const engineSet = useCallback(
    (speed01: number) => {
      if (!enabledRef.current) return;
      const ctx = ensure();
      if (!ctx) return;
      if (!engineRef.current) {
        const osc = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        osc.type = "sawtooth";
        osc2.type = "square";
        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = 1200;
        const gain = ctx.createGain();
        gain.gain.value = 0.0001;
        const g2 = ctx.createGain();
        g2.gain.value = 0.3;
        osc.connect(filter);
        osc2.connect(g2).connect(filter);
        filter.connect(gain).connect(ctx.destination);
        osc.start();
        osc2.start();
        engineRef.current = { osc, osc2, gain, filter };
      }
      const e = engineRef.current;
      const s = Math.max(0, Math.min(1, speed01));
      // Gear-like sawtooth: rpm resets on each "gear" band
      const band = (s * 7) % 1;
      const f = 70 + (0.15 + band * 0.85) * 420;
      const t = ctx.currentTime;
      e.osc.frequency.setTargetAtTime(f, t, 0.05);
      e.osc2.frequency.setTargetAtTime(f * 2, t, 0.05);
      e.filter.frequency.setTargetAtTime(700 + band * 2400, t, 0.05);
      e.gain.gain.setTargetAtTime(0.03 + s * 0.07, t, 0.08);
    },
    [ensure],
  );

  useEffect(() => () => {
    ctxRef.current?.close().catch(() => {});
  }, []);

  const value = useMemo(
    () => ({ enabled, toggle, rev, click, engineSet, engineStop }),
    [enabled, toggle, rev, click, engineSet, engineStop],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
