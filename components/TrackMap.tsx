"use client";

import { motion } from "framer-motion";

export default function TrackMap({ path, color = "#e10600", label, dot = true }: { path: string; color?: string; label: string; dot?: boolean }) {
  return (
    <svg viewBox="0 0 400 260" className="h-full w-full" role="img" aria-label={label}>
      <defs>
        <filter id="glow">
          <feGaussianBlur stdDeviation="4" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <path d={path} fill="none" stroke="#ffffff14" strokeWidth="16" strokeLinejoin="round" />
      <motion.path
        key={path}
        d={path}
        fill="none"
        stroke={color}
        strokeWidth="4"
        strokeLinejoin="round"
        strokeLinecap="round"
        filter="url(#glow)"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 2, ease: "easeInOut" }}
      />
      <path d={path} fill="none" stroke="#fff" strokeWidth="1" strokeDasharray="2 10" opacity="0.5" />
      {dot && (
        <circle
          r="6"
          fill="#fff"
          style={{
            offsetPath: `path("${path}")`,
            animation: "trackdot 5s linear infinite",
            filter: `drop-shadow(0 0 6px ${color})`,
          } as React.CSSProperties}
        />
      )}
    </svg>
  );
}
