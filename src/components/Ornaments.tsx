const GARLAND_COLORS = ['#E7A32A', '#F0B94A', '#E87063', '#E7A32A', '#D9822B'];

/** Hanging marigold garland drawn as SVG beads along a sagging curve. Decorative. */
export function Garland({ beads = 22, sag = 46 }: { beads?: number; sag?: number }) {
  const w = 400;
  const items = Array.from({ length: beads }, (_, i) => {
    const t = i / (beads - 1);
    return { x: 8 + t * (w - 16), y: 10 + sag * 4 * t * (1 - t), c: GARLAND_COLORS[i % GARLAND_COLORS.length] };
  });
  return (
    <svg className="garland" viewBox={`0 0 ${w} ${sag + 24}`} preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path
        d={`M8 10 Q ${w / 2} ${10 + sag * 2} ${w - 8} 10`}
        fill="none"
        stroke="#316F62"
        strokeWidth="1.5"
      />
      {items.map((b, i) => (
        <circle key={i} cx={b.x} cy={b.y + 4} r="7.5" fill={b.c} stroke="#B9731A" strokeWidth="0.8" />
      ))}
    </svg>
  );
}

/** Brass diya with a softly flickering flame. Decorative. */
export function Diya({ className = '' }: { className?: string }) {
  return (
    <svg className={`diya ${className}`} viewBox="0 0 80 70" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="flameGlow" cx="50%" cy="60%" r="60%">
          <stop offset="0" stopColor="#FFE9A8" />
          <stop offset="1" stopColor="#FFB02E" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="brass" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#F4C25A" />
          <stop offset="1" stopColor="#B9731A" />
        </linearGradient>
      </defs>
      <circle cx="40" cy="26" r="26" fill="url(#flameGlow)" className="diya-glow" />
      <path className="diya-flame" d="M40 8c7 8 9 14 5 20-2 3-8 3-10 0-4-6-2-12 5-20z" fill="#FFB02E" />
      <path className="diya-flame" d="M40 17c3 4 4 7 2 10-1 1.500-4 1.500-4 0-2-3-1-6 2-10z" fill="#FFF3C4" />
      <path d="M6 38h68c0 14-14 24-34 24S6 52 6 38z" fill="url(#brass)" />
      <path d="M14 38h52" stroke="#8A5410" strokeWidth="1.500" />
      <rect x="28" y="62" width="24" height="5" rx="2" fill="#B9731A" />
    </svg>
  );
}

/** Thin gold divider with a central lotus diamond. Decorative. */
export function Divider() {
  return (
    <svg className="divider" viewBox="0 0 240 24" aria-hidden="true" focusable="false">
      <path d="M0 12h98M142 12h98" stroke="#E7A32A" strokeWidth="1" />
      <path d="M120 2l8 10-8 10-8-10z" fill="#E7A32A" />
      <path d="M104 12l6-4 4 4-4 4zM136 12l-6-4-4 4 4 4z" fill="#E87063" />
    </svg>
  );
}

const PETAL_COUNT = 12;

/** Sparse CSS-only drifting petals (disabled for reduced motion). */
export function Petals() {
  return (
    <div className="petals" aria-hidden="true">
      {Array.from({ length: PETAL_COUNT }, (_, i) => (
        <span
          key={i}
          className={`petal petal-${i % 3}`}
          style={{
            left: `${(i * 83) % 100}%`,
            animationDelay: `${-((i * 3.7) % 16)}s`,
            animationDuration: `${14 + ((i * 5) % 9)}s`,
            transform: `scale(${0.7 + ((i * 7) % 5) / 10})`,
          }}
        />
      ))}
    </div>
  );
}
