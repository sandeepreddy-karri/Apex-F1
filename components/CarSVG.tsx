// Original stylised F1-style side-profile illustration (not any team's real livery).
export default function CarSVG({
  color = "#e10600",
  accent = "#ffffff",
  className = "",
  wheelSpin = false,
}: {
  color?: string;
  accent?: string;
  className?: string;
  wheelSpin?: boolean;
}) {
  const wheel = (cx: number, cy: number, r: number) => (
    <g transform={`translate(${cx} ${cy})`}>
      <circle r={r} fill="#0a0a0c" stroke="#222" strokeWidth="3" />
      <circle r={r * 0.58} fill="#16161a" stroke="#333" strokeWidth="2" />
      <g style={wheelSpin ? { animation: "spin 0.35s linear infinite", transformOrigin: "center" } : undefined}>
        {[0, 72, 144, 216, 288].map((a) => (
          <rect key={a} x={-2} y={-r * 0.55} width={4} height={r * 0.5} fill="#555" transform={`rotate(${a})`} />
        ))}
      </g>
      <circle r={r * 0.12} fill={accent} />
    </g>
  );
  return (
    <svg viewBox="0 0 800 260" className={className} role="img" aria-label="Stylised Formula 1 car illustration">
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
      <defs>
        <linearGradient id={`body-${color}`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={color} />
          <stop offset="1" stopColor="#000" stopOpacity="0.55" />
        </linearGradient>
      </defs>
      {/* ground shadow */}
      <ellipse cx="400" cy="232" rx="340" ry="12" fill="#000" opacity="0.55" />
      {/* rear wing */}
      <rect x="40" y="48" width="12" height="82" fill="#111" />
      <rect x="22" y="40" width="96" height="14" rx="3" fill={accent} opacity="0.92" />
      <rect x="30" y="62" width="82" height="9" rx="3" fill="#1b1b20" />
      {/* diffuser / floor */}
      <path d="M60 198 L230 206 L600 206 L720 200 L720 190 L60 186 Z" fill="#0c0c0f" />
      {/* main body */}
      <path
        d="M60 160 L130 126 L250 108 L330 82 L380 70 L410 76 L450 100 L560 120 L690 150 L760 168 L762 184 L690 190 L220 192 L70 186 Z"
        fill={`url(#body-${color})`}
      />
      {/* sidepod highlight */}
      <path d="M250 150 L420 124 L560 138 L400 168 Z" fill="#000" opacity="0.28" />
      <path d="M260 140 L420 116 L548 128" stroke={accent} strokeWidth="3" fill="none" opacity="0.8" />
      {/* cockpit + halo */}
      <path d="M300 96 Q340 70 392 82 L420 100 L330 106 Z" fill="#06060a" />
      <circle cx="362" cy="88" r="13" fill={accent} />
      <path d="M318 108 Q350 60 420 100" stroke="#bfc3cc" strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M416 104 L428 90" stroke="#bfc3cc" strokeWidth="5" strokeLinecap="round" />
      {/* airbox */}
      <path d="M300 96 L350 56 L392 60 L380 84 Z" fill={color} opacity="0.95" />
      {/* nose + front wing */}
      <path d="M690 150 L770 172 L770 182 L690 186 Z" fill="#0e0e12" />
      <rect x="716" y="196" width="76" height="8" rx="2" fill={accent} />
      <rect x="708" y="204" width="90" height="6" rx="2" fill="#18181d" />
      <rect x="772" y="186" width="6" height="26" fill="#111" />
      {/* number */}
      <text x="520" y="168" fontFamily="Impact, sans-serif" fontSize="30" fill={accent} opacity="0.9">
        01
      </text>
      {/* wheels */}
      {wheel(190, 196, 42)}
      {wheel(612, 200, 38)}
    </svg>
  );
}
