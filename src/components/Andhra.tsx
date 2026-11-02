/** Andhra wedding ornaments, all decorative SVG. */

/** Mango-leaf toranam strung with marigolds (maavidaku thoranam). */
export function MangoToranam({ count = 16, className = '' }: { count?: number; className?: string }) {
  const w = 800;
  const items = Array.from({ length: count }, (_, i) => {
    const t = (i + 0.5) / count;
    const x = t * w;
    const y = 6 + Math.sin(t * Math.PI) * 10;
    return { x, y, i };
  });
  return (
    <svg className={`toranam ${className}`} viewBox={`0 0 ${w} 76`} preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path d={`M0 6Q${w / 2} 26 ${w} 6`} fill="none" stroke="#2b6a3a" strokeWidth="2.5" />
      {items.map(({ x, y, i }) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <path d="M0 0c-10 12-10 34 0 52c10-18 10-40 0-52z" fill={i % 2 ? '#3f8a49' : '#2b6a3a'} />
          <path d="M0 4v44" stroke="#b9dca0" strokeWidth="1" opacity=".7" />
          <circle cx="0" cy="-1" r="5.5" fill={i % 3 === 0 ? '#f6a21b' : '#e9831a'} stroke="#b9731a" strokeWidth=".7" />
        </g>
      ))}
    </svg>
  );
}

/** Hanging marigold string (puvvula dandalu). */
export function MarigoldString({ beads = 18, className = '' }: { beads?: number; className?: string }) {
  return (
    <svg className={`mstring ${className}`} viewBox={`0 0 20 ${beads * 13}`} preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path d={`M10 0V${beads * 13}`} stroke="#2b6a3a" strokeWidth="1.2" />
      {Array.from({ length: beads }, (_, i) => (
        <circle key={i} cx="10" cy={7 + i * 13} r="6.2" fill={i % 3 === 1 ? '#fffaf0' : i % 2 ? '#f6a21b' : '#e9831a'} stroke="#b9731a" strokeWidth=".6" />
      ))}
    </svg>
  );
}

/** Banana plant with a stem and two broad leaves (arati kundalu). */
export function BananaPlant({ className = '', flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg className={`banana ${className}`} viewBox="0 0 120 360" aria-hidden="true" focusable="false" style={flip ? { transform: 'scaleX(-1)' } : undefined}>
      <defs>
        <linearGradient id={`bn-s-${flip ? 'r' : 'l'}`} x1="0" x2="1">
          <stop offset="0" stopColor="#6fa352" /><stop offset=".5" stopColor="#a8d385" /><stop offset="1" stopColor="#6fa352" />
        </linearGradient>
      </defs>
      <path d="M50 360l6-250h14l6 250z" fill={`url(#bn-s-${flip ? 'r' : 'l'})`} />
      <path d="M52 310h22M53 260h20M54 210h18M55 160h16" stroke="#5a8f40" strokeWidth="1.5" opacity=".7" />
      <path d="M63 112C20 100-6 60 4 20c34 10 56 40 59 92z" fill="#3f8a49" />
      <path d="M63 112C34 70 20 44 4 20" stroke="#9ed07a" strokeWidth="1.4" fill="none" />
      <path d="M63 112C100 96 122 60 114 18c-32 12-52 40-51 94z" fill="#4f9a4c" />
      <path d="M63 112C86 70 100 44 114 18" stroke="#b9dca0" strokeWidth="1.4" fill="none" />
      <path d="M63 118C40 130 24 150 22 176c28-6 40-28 41-58z" fill="#2f7a3f" />
    </svg>
  );
}

/** Muggu / rangoli: eight-petal lotus with a dotted rim. */
export function Muggu({ className = '' }: { className?: string }) {
  const petals = Array.from({ length: 8 }, (_, i) => i * 45);
  const dots = Array.from({ length: 24 }, (_, i) => i * 15);
  return (
    <svg className={`muggu ${className}`} viewBox="-100 -100 200 200" aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
        {petals.map((a) => (
          <path key={a} transform={`rotate(${a})`} d="M0 -14C-16 -34-14 -60 0 -76C14 -60 16 -34 0 -14z" />
        ))}
        {petals.map((a) => (
          <path key={`i${a}`} transform={`rotate(${a + 22.5})`} d="M0 -30C-7 -42-6 -54 0 -62C6 -54 7 -42 0 -30z" opacity=".7" />
        ))}
        <circle r="10" /><circle r="4" fill="currentColor" />
        <circle r="88" opacity=".6" />
      </g>
      <g fill="currentColor">{dots.map((a) => <circle key={a} transform={`rotate(${a}) translate(0 -94)`} r="1.8" />)}</g>
    </svg>
  );
}

/** Thamboolam plate: kumkum, turmeric, betel leaves, coconut, bananas. */
export function Thamboolam({ className = '' }: { className?: string }) {
  return (
    <svg className={`thamboolam ${className}`} viewBox="0 0 300 200" role="img" aria-label="A brass thamboolam plate with kumkum, turmeric, betel leaves, a coconut and bananas">
      <defs>
        <linearGradient id="th-brass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f6cb6a" /><stop offset="1" stopColor="#b9731a" />
        </linearGradient>
        <radialGradient id="th-coco" cx=".35" cy=".3" r=".8">
          <stop offset="0" stopColor="#a67a4b" /><stop offset="1" stopColor="#5b3a1e" />
        </radialGradient>
      </defs>
      <ellipse cx="150" cy="168" rx="130" ry="20" fill="#000" opacity=".18" />
      <ellipse cx="150" cy="150" rx="132" ry="34" fill="url(#th-brass)" />
      <ellipse cx="150" cy="144" rx="116" ry="26" fill="#f9dd8e" />
      <ellipse cx="150" cy="144" rx="104" ry="21" fill="none" stroke="#c98b25" strokeWidth="1.5" strokeDasharray="3 4" />
      {/* betel leaves */}
      <path d="M60 140q18-44 56-34q-6 34-56 34z" fill="#3f8a49" /><path d="M64 138q24-22 46-30" stroke="#a5d17f" strokeWidth="1.2" fill="none" />
      <path d="M96 150q30-40 62-22q-12 30-62 22z" fill="#2f7a3f" />
      {/* bananas */}
      <path d="M190 138q34-28 70-8q-30 6-70 8z" fill="#f2cf47" /><path d="M192 146q36-24 66-2q-28 4-66 2z" fill="#e8c23a" />
      {/* coconut */}
      <circle cx="150" cy="104" r="30" fill="url(#th-coco)" />
      <path d="M150 74q-10 10-12 24M150 74q10 10 12 24M150 74v30" stroke="#8a6238" strokeWidth="2" fill="none" />
      <path d="M142 70q8-14 8-14t8 14" fill="#e9831a" />
      {/* kumkum + turmeric heaps */}
      <path d="M72 150q14-30 30 0z" fill="#c8321f" /><ellipse cx="87" cy="150" rx="15" ry="4" fill="#a8261a" />
      <path d="M110 160q14-28 30 0z" fill="#f2b81d" /><ellipse cx="125" cy="160" rx="15" ry="4" fill="#d79a0f" />
      {/* flowers */}
      {[[210, 118], [226, 124], [200, 126], [236, 138]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="7" fill={i % 2 ? '#f6a21b' : '#fffaf0'} stroke="#e0b25a" strokeWidth=".8" />)}
    </svg>
  );
}

/** Brass hanging bell on a chain. */
export function TempleBell({ className = '', len = 80 }: { className?: string; len?: number }) {
  return (
    <svg className={`tbell ${className}`} viewBox={`0 0 40 ${len + 56}`} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="bell-g" x1="0" x2="1">
          <stop offset="0" stopColor="#b9731a" /><stop offset=".4" stopColor="#f6cb6a" /><stop offset="1" stopColor="#9a5e12" />
        </linearGradient>
      </defs>
      <path d={`M20 0V${len}`} stroke="#8a5410" strokeWidth="2" strokeDasharray="3 2" />
      <path d={`M20 ${len}c-4 0-8 4-8 10c-2 10-8 18-10 28h36c-2-10-8-18-10-28c0-6-4-10-8-10z`} fill="url(#bell-g)" />
      <ellipse cx="20" cy={len + 40} rx="18" ry="3.5" fill="#8a5410" />
      <circle cx="20" cy={len + 46} r="4" fill="#d79a2b" />
    </svg>
  );
}
