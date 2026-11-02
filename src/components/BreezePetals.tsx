/** Lightweight, deterministic decorations; no layout, pointer or scroll effects. */
export function BreezePetals() {
  return <div className="breeze-petals" aria-hidden="true">
    {Array.from({ length: 20 }, (_, i) => <span className={`breeze-petal breeze-petal-${i % 3}`} key={i} style={{
      left: `${(i * 41) % 105 - 5}%`,
      animationDuration: `${15 + i % 7 * 2}s`,
      animationDelay: `${-i * 2.7}s`,
      width: `${7 + i % 5 * 2}px`,
      height: `${11 + i % 5 * 2}px`,
      opacity: .35 + (i % 4) * .12,
    }}><i /></span>)}
  </div>;
}
