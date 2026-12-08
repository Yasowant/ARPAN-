// ARPANÉ logo — "Arpan" means an offering. The emblem is a lotus
// (the offering) resting on the peak of an elegant letter A, set
// inside a double gold ring.

export function LogoMark({ size = 56, color = "#5b1a33", gold = "#c9a24b" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="47" fill="none" stroke={gold} strokeWidth="1.6" />
      <circle cx="50" cy="50" r="42.5" fill="none" stroke={gold} strokeWidth="0.6" />
      {/* lotus */}
      <path d="M50 12 C55 18 55 24 50 30 C45 24 45 18 50 12 Z" fill={gold} />
      <path d="M50 30 C43 28 38.5 23 38.5 17.5 C44 19.5 48 23.5 50 30 Z" fill={gold} opacity="0.85" />
      <path d="M50 30 C57 28 61.5 23 61.5 17.5 C56 19.5 52 23.5 50 30 Z" fill={gold} opacity="0.85" />
      {/* letter A */}
      <path d="M29 77 L50 32 L71 77" fill="none" stroke={color} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M38.5 60 Q50 53 61.5 60" fill="none" stroke={color} strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="50" cy="84" r="1.6" fill={gold} />
    </svg>
  );
}

export default function Logo({ size = 48, light = false, showSub = true }) {
  const color = light ? "#fff7f2" : "#5b1a33";
  return (
    <span className="logo">
      <LogoMark size={size} color={color} />
      <span className="logo-text">
        <span className="logo-name" style={{ color }}>ARPANÉ</span>
        {showSub && <span className="logo-sub">Women&apos;s Collection</span>}
      </span>
    </span>
  );
}
