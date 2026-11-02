/**
 * Original hand-built, Ghibli-inspired illustrations of the couple.
 * Soft painterly gradients, rounded shapes, closed-eye smiles. No photography.
 */
const SKIN = '#e2ab80';
const SKIN_L = '#ebbc94';
const HAIR = '#2b1b15';
const GOLD = '#d9a233';

function Face({ cx, cy, s = 1 }: { cx: number; cy: number; s?: number }) {
  return (
    <g transform={`translate(${cx} ${cy}) scale(${s})`} fill="none" strokeLinecap="round">
      <path d="M-9 -1q3.5 4 7 0M2 -1q3.5 4 7 0" stroke="#3a2118" strokeWidth="1.6" />
      <path d="M-4 8q4 4 8 0" stroke="#a5453a" strokeWidth="1.6" />
      <ellipse cx="-12" cy="5" rx="4" ry="2.6" fill="#ee8f7f" stroke="none" opacity=".55" />
      <ellipse cx="12" cy="5" rx="4" ry="2.6" fill="#ee8f7f" stroke="none" opacity=".55" />
    </g>
  );
}

function Jasmine({ x, y, r = 3 }: { x: number; y: number; r?: number }) {
  return <circle cx={x} cy={y} r={r} fill="#fffdf2" stroke="#e8dcc0" strokeWidth=".6" />;
}

/** Chapter 1: sitting together under a banyan tree, looking at the hills. */
export function UnderTreeArt({ className = '' }: { className?: string }) {
  return (
    <svg className={`art ${className}`} viewBox="0 0 400 300" role="img" aria-label="Illustration of the couple sitting together under a tree, looking over green hills at sunset">
      <defs>
        <linearGradient id="ut-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f6b98b" />
          <stop offset=".55" stopColor="#fbd9ad" />
          <stop offset="1" stopColor="#fff0d2" />
        </linearGradient>
        <radialGradient id="ut-sun" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#fffbe8" />
          <stop offset="1" stopColor="#fffbe8" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="300" fill="url(#ut-sky)" />
      <circle cx="290" cy="112" r="82" fill="url(#ut-sun)" />
      <circle cx="290" cy="112" r="22" fill="#fff6d6" />
      <g fill="#fff" opacity=".7">
        <ellipse cx="120" cy="70" rx="46" ry="9" /><ellipse cx="150" cy="62" rx="30" ry="8" />
        <ellipse cx="330" cy="44" rx="38" ry="7" />
      </g>
      <path d="M0 170q60-40 130-14t140-12q70-14 130 18v140H0z" fill="#b7cf9b" />
      <path d="M0 196q80-34 160-8t240-14v126H0z" fill="#8db77a" />
      <path d="M0 222q100-26 200-6t200-8v92H0z" fill="#6b9a62" />
      {/* tree */}
      <path d="M52 300c10-60 4-110 18-170l22 6c-10 60-2 110 6 164z" fill="#6a4a36" />
      <path d="M70 150q-24 30-48 40M86 140q20 24 50 30" stroke="#6a4a36" strokeWidth="9" strokeLinecap="round" fill="none" />
      <g fill="#4f8545"><circle cx="40" cy="70" r="52" /><circle cx="110" cy="48" r="58" /><circle cx="170" cy="86" r="46" /><circle cx="86" cy="116" r="44" /></g>
      <g fill="#78ad63" opacity=".9"><circle cx="70" cy="50" r="30" /><circle cx="140" cy="40" r="28" /><circle cx="30" cy="100" r="22" /><circle cx="160" cy="98" r="22" /></g>
      <g fill="#a6cf84" opacity=".8"><circle cx="100" cy="28" r="14" /><circle cx="52" cy="64" r="12" /><circle cx="150" cy="70" r="12" /></g>
      {/* ledge */}
      <path d="M0 246h400v54H0z" fill="#b99c78" />
      <path d="M0 246h400v8H0z" fill="#d6bd96" />
      <path d="M0 270h400M130 254v46M290 254v46" stroke="#a08560" strokeWidth="1.5" />
      {/* groom (from behind, leaning in) */}
      <g transform="rotate(4 205 200)">
        <path d="M176 248q-3-60 28-70 31 10 28 70z" fill="#f6ecd6" />
        <path d="M204 180v68" stroke="#e2d4b4" strokeWidth="1.5" />
        <rect x="197" y="165" width="14" height="14" rx="6" fill={SKIN} />
        <circle cx="204" cy="152" r="20" fill={HAIR} />
        <ellipse cx="224" cy="156" rx="3.5" ry="5" fill={SKIN} />
      </g>
      {/* bride (from behind, head tilted toward him) */}
      <g>
        <path d="M244 248q-3-54 26-66 29 12 26 66z" fill="#fbf4e2" />
        <path d="M244 248q-3-54 26-66" fill="none" stroke={GOLD} strokeWidth="5" opacity=".9" />
        <path d="M270 182q18 14 26 66" fill="none" stroke={GOLD} strokeWidth="3" opacity=".7" />
        <rect x="263" y="168" width="13" height="14" rx="6" fill={SKIN_L} />
        <g transform="rotate(-9 270 156)">
          <circle cx="270" cy="154" r="18" fill={HAIR} />
          <path d="M282 164q22 22 6 66" stroke={HAIR} strokeWidth="9" strokeLinecap="round" fill="none" />
          <Jasmine x={256} y={146} r={3.4} /><Jasmine x={262} y={140} r={3.4} /><Jasmine x={270} y={137} r={3.4} /><Jasmine x={278} y={139} r={3.4} /><Jasmine x={284} y={145} r={3.4} />
          <Jasmine x={290} y={190} /><Jasmine x={292} y={204} /><Jasmine x={289} y={218} />
        </g>
      </g>
      {/* hands resting together */}
      <ellipse cx="236" cy="244" rx="9" ry="4.5" fill={SKIN_L} />
      <g stroke="#fff" strokeWidth="1.4" fill="none" strokeLinecap="round" opacity=".9"><path d="M326 66q6-6 12 0q6-6 12 0M350 86q5-5 10 0q5-5 10 0" /></g>
      <g fill="#f4a7a0" opacity=".85"><ellipse cx="190" cy="120" rx="4" ry="2.4" transform="rotate(30 190 120)" /><ellipse cx="320" cy="156" rx="4" ry="2.4" transform="rotate(-20 320 156)" /><ellipse cx="360" cy="196" rx="4" ry="2.4" /></g>
    </svg>
  );
}

/** Chapter 2: two hands about to touch. */
export function HandsArt({ className = '' }: { className?: string }) {
  return (
    <svg className={`art ${className}`} viewBox="0 0 400 300" role="img" aria-label="Illustration of two hands reaching toward each other, a gold-bangled hand and a hand in a cream sleeve">
      <defs>
        <linearGradient id="ha-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fbd0a2" /><stop offset="1" stopColor="#fdeccb" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#ha-bg)" />
      <g fill="#fff6dc">
        <circle cx="60" cy="60" r="26" opacity=".35" /><circle cx="120" cy="40" r="14" opacity=".4" /><circle cx="330" cy="70" r="30" opacity=".3" /><circle cx="270" cy="30" r="12" opacity=".45" />
      </g>
      <path d="M0 300V230q30-70 100-50t110-60q50 40 90 20t100 60v100z" fill="#7da56d" opacity=".45" />
      {/* distant temple roof */}
      <path d="M250 300v-40l50-44 50 44v40z" fill="#b5623d" opacity=".55" />
      <path d="M262 262h76" stroke="#8d4528" strokeWidth="2" opacity=".5" />
      {/* groom arm: cream sleeve + wrist + hand */}
      <path d="M-10 150l120-12 8 40-130 12z" fill="#f7eedb" />
      <path d="M-10 160q60 0 120-20" stroke="#e5d6b4" strokeWidth="2" fill="none" />
      <rect x="108" y="140" width="14" height="38" rx="4" fill="#6b4a36" transform="rotate(-6 115 160)" />
      <path d="M120 144l60 2q22 4 40 20" stroke={SKIN} strokeWidth="26" strokeLinecap="round" fill="none" />
      <ellipse cx="198" cy="152" rx="26" ry="15" fill={SKIN} />
      <path d="M212 156q26 4 46 16" stroke={SKIN} strokeWidth="9.5" strokeLinecap="round" fill="none" />
      <path d="M208 164q10 14 4 22" stroke={SKIN} strokeWidth="9" strokeLinecap="round" fill="none" />
      <path d="M200 166q4 14-2 22" stroke={SKIN} strokeWidth="8.5" strokeLinecap="round" fill="none" />
      <path d="M200 140q-4-10 8-14" stroke={SKIN} strokeWidth="9" strokeLinecap="round" fill="none" />
      {/* bride arm: gold bangles + hand */}
      <path d="M416 112l-66 28" stroke={SKIN_L} strokeWidth="24" strokeLinecap="round" fill="none" />
      <g stroke={GOLD} strokeWidth="3" strokeLinecap="round">
        <path d="M390 109l9 21M382 112l9 21M374 116l9 21M366 120l9 21" />
      </g>
      <path d="M356 136l-26 4" stroke={SKIN_L} strokeWidth="24" strokeLinecap="round" fill="none" />
      <ellipse cx="322" cy="146" rx="26" ry="14" fill={SKIN_L} transform="rotate(-8 322 146)" />
      <path d="M306 146q-20 2-30 16" stroke={SKIN_L} strokeWidth="8.5" strokeLinecap="round" fill="none" />
      <path d="M312 156q-14 8-14 20" stroke={SKIN_L} strokeWidth="8" strokeLinecap="round" fill="none" />
      <path d="M322 158q-12 12-10 24" stroke={SKIN_L} strokeWidth="7.5" strokeLinecap="round" fill="none" />
      <g fill="#fff" opacity=".8"><circle cx="262" cy="150" r="2.2" /><circle cx="266" cy="144" r="1.4" /><circle cx="258" cy="144" r="1.2" /></g>
    </svg>
  );
}

/** Chapter 3: the ceremony: couple under a mandapam exchanging garlands. */
export function MandapamArt({ className = '' }: { className?: string }) {
  const leaves = Array.from({ length: 14 }, (_, i) => 36 + i * 24);
  return (
    <svg className={`art ${className}`} viewBox="0 0 400 300" role="img" aria-label="Illustration of the couple smiling at each other in a wedding mandapam with banana stems and mango leaf toranam">
      <defs>
        <linearGradient id="mn-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe3b0" /><stop offset="1" stopColor="#fbc98a" />
        </linearGradient>
        <radialGradient id="mn-glow" cx=".5" cy=".55" r=".5">
          <stop offset="0" stopColor="#fff3cf" stopOpacity=".9" /><stop offset="1" stopColor="#fff3cf" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="300" fill="url(#mn-bg)" />
      <rect width="400" height="300" fill="url(#mn-glow)" />
      {/* canopy */}
      <path d="M20 40h360l-20 30H40z" fill="#b3261e" />
      <path d="M40 70h320" stroke={GOLD} strokeWidth="5" />
      <g fill="#fff6d8" opacity=".9">{Array.from({ length: 10 }, (_, i) => <circle key={i} cx={64 + i * 30} cy={55} r="3" />)}</g>
      {/* mango toranam */}
      <path d="M40 72q160 22 320 0" stroke="#2f6b3a" strokeWidth="2" fill="none" />
      {leaves.map((x, i) => {
        const y = 72 + Math.sin(((x - 40) / 320) * Math.PI) * 11;
        return <path key={x} d={`M${x} ${y}q-6 12 0 24q6-12 0-24z`} fill={i % 2 ? '#3f8a49' : '#2f6b3a'} />;
      })}
      {/* banana stems */}
      {[30, 370].map((x) => {
        const d = x < 200 ? 1 : -1;
        return (
          <g key={x}>
            <path d={`M${x - 9} 290l5-188h8l5 188z`} fill="#8bbf6c" />
            <path d={`M${x - 4} 290l2-188`} stroke="#6fa352" strokeWidth="2" />
            <path d={`M${x} 112q${40 * d} -22 ${60 * d} 18q${-30 * d} 6 ${-60 * d} -18z`} fill="#4f9a4c" />
            <path d={`M${x} 128q${30 * d} -12 ${44 * d} 24q${-24 * d} 4 ${-44 * d} -24z`} fill="#3f8a49" />
          </g>
        );
      })}
      {/* floor + muggu */}
      <path d="M0 262q200-22 400 0v38H0z" fill="#e8b878" />
      <ellipse cx="200" cy="274" rx="120" ry="14" fill="#fff7e4" opacity=".85" />
      <g fill="#d9503a" opacity=".8">{Array.from({ length: 9 }, (_, i) => <circle key={i} cx={110 + i * 22} cy={274} r="2.2" />)}</g>
      {/* groom */}
      <g>
        <path d="M148 268l8-90h46l8 90z" fill="#f7ecd2" />
        <path d="M152 236h56" stroke={GOLD} strokeWidth="4" />
        <path d="M150 196q-18 28 6 60" stroke="#f1d78a" strokeWidth="9" strokeLinecap="round" fill="none" />
        <path d="M156 178q24 14 48 0l2 14q-26 16-52 0z" fill="#f1d78a" opacity=".85" />
        <circle cx="180" cy="148" r="25" fill={SKIN} />
        <path d="M156 146q0-30 26-30t24 26q-8-14-24-14t-26 18z" fill={HAIR} />
        <Face cx={182} cy={150} s={1} />
        <g>{[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={158 + i * 7} cy={188 + Math.sin((i / 5) * Math.PI) * 12} r="4.2" fill={i % 2 ? '#f4a21b' : '#e9831a'} />)}</g>
      </g>
      {/* bride */}
      <g>
        <path d="M212 268l6-88h44l6 88z" fill="#b1252b" />
        <path d="M212 268l6-88" stroke={GOLD} strokeWidth="6" />
        <path d="M216 232h48M217 218h46" stroke={GOLD} strokeWidth="2.5" opacity=".9" />
        <path d="M262 180q18 30 4 80" stroke={GOLD} strokeWidth="7" opacity=".85" fill="none" />
        <circle cx="236" cy="148" r="25" fill={SKIN_L} />
        <path d="M212 148q0-32 26-32t26 28q-6-12-26-12t-26 16z" fill={HAIR} />
        <path d="M262 150q16 44 6 92" stroke={HAIR} strokeWidth="10" strokeLinecap="round" fill="none" />
        <Face cx={238} cy={152} s={1} />
        <path d="M229 124q7-8 14 0" stroke={GOLD} strokeWidth="2.4" fill="none" />
        <circle cx="236" cy="130" r="2" fill="#c8321f" />
        {[0, 1, 2, 3, 4, 5].map((i) => <Jasmine key={i} x={216 + i * 9} y={118 + Math.abs(2 - i) * 1.5} r={3.4} />)}
        <g>{[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={218 + i * 7} cy={188 + Math.sin((i / 5) * Math.PI) * 12} r="4.2" fill={i % 2 ? '#f4a21b' : '#fff8e0'} stroke="#e9c97a" strokeWidth=".6" />)}</g>
      </g>
      {/* hands meeting */}
      <ellipse cx="204" cy="212" rx="8" ry="5" fill={SKIN_L} />
      <g fill="#f4a7a0" opacity=".9">
        <ellipse cx="90" cy="150" rx="4" ry="2.4" transform="rotate(30 90 150)" /><ellipse cx="320" cy="180" rx="4" ry="2.4" transform="rotate(-30 320 180)" /><ellipse cx="300" cy="120" rx="3.6" ry="2.2" />
      </g>
    </svg>
  );
}
