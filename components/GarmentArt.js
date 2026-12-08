// Elegant SVG garment illustrations used as placeholder visuals.
// Replace with real photos by setting `image` on a product.

const shapes = {
  kurti: (c, a, pid) => (
    <>
      <path d="M70 62 L130 62 L152 84 L141 98 L132 90 L138 214 L62 214 L68 90 L59 98 L48 84 Z" fill={c} />
      <path d="M70 62 L130 62 L152 84 L141 98 L132 90 L138 214 L62 214 L68 90 L59 98 L48 84 Z" fill={`url(#motif-${pid})`} />
      <path d="M88 62 L100 82 L112 62" fill="none" stroke={a} strokeWidth="3" />
      <rect x="62" y="198" width="76" height="8" fill={a} opacity="0.9" />
      <line x1="100" y1="82" x2="100" y2="120" stroke={a} strokeWidth="1.5" strokeDasharray="3 4" />
    </>
  ),
  suit: (c, a, pid) => (
    <>
      <path d="M75 62 L125 62 L146 84 L136 98 L128 90 L126 120 L162 228 L38 228 L74 120 L72 90 L64 98 L54 84 Z" fill={c} />
      <path d="M75 62 L125 62 L146 84 L136 98 L128 90 L126 120 L162 228 L38 228 L74 120 L72 90 L64 98 L54 84 Z" fill={`url(#motif-${pid})`} />
      <path d="M74 120 L126 120" stroke={a} strokeWidth="4" />
      <path d="M42 216 L158 216" stroke={a} strokeWidth="6" />
      <path d="M128 64 C150 100 92 140 60 236" fill="none" stroke={a} strokeWidth="14" strokeLinecap="round" opacity="0.55" />
      <path d="M90 62 Q100 76 110 62" fill="none" stroke={a} strokeWidth="3" />
    </>
  ),
  lehenga: (c, a, pid) => (
    <>
      <path d="M78 62 L122 62 L135 76 L126 84 L120 78 L118 100 L82 100 L80 78 L74 84 L65 76 Z" fill={c} />
      <path d="M80 106 L120 106 L170 232 Q100 246 30 232 Z" fill={c} />
      <path d="M80 106 L120 106 L170 232 Q100 246 30 232 Z" fill={`url(#motif-${pid})`} />
      <path d="M36 218 Q100 232 164 218" fill="none" stroke={a} strokeWidth="8" />
      <path d="M80 106 L120 106" stroke={a} strokeWidth="5" />
      <path d="M122 64 C160 96 166 160 150 226" fill="none" stroke={a} strokeWidth="12" strokeLinecap="round" opacity="0.5" />
      <path d="M90 62 Q100 74 110 62" fill="none" stroke={a} strokeWidth="2.5" />
    </>
  ),
  saree: (c, a, pid) => (
    <>
      <path d="M80 62 L120 62 L130 74 L122 82 L118 78 L116 98 L84 98 L82 78 L78 82 L70 74 Z" fill={a} />
      <path d="M78 102 L124 102 L142 234 L62 234 Z" fill={c} />
      <path d="M78 102 L124 102 L142 234 L62 234 Z" fill={`url(#motif-${pid})`} />
      {[88, 96, 104, 112].map((x) => (
        <line key={x} x1={x} y1="150" x2={x + (x - 100) * 0.25} y2="232" stroke={a} strokeWidth="1.2" opacity="0.7" />
      ))}
      <path d="M64 222 L140 222" stroke={a} strokeWidth="7" />
      <path d="M118 60 C152 92 142 150 152 222 L172 216 C160 150 168 92 128 56 Z" fill={c} />
      <path d="M118 60 C152 92 142 150 152 222 L172 216 C160 150 168 92 128 56 Z" fill={`url(#motif-${pid})`} />
      <path d="M152 222 L172 216 L170 200 L150 206 Z" fill={a} />
    </>
  ),
  dress: (c, a, pid) => (
    <>
      <path d="M82 62 L118 62 L124 72 L118 102 L162 230 Q100 242 38 230 L82 102 L76 72 Z" fill={c} />
      <path d="M82 62 L118 62 L124 72 L118 102 L162 230 Q100 242 38 230 L82 102 L76 72 Z" fill={`url(#motif-${pid})`} />
      <rect x="80" y="98" width="40" height="7" rx="3" fill={a} />
      <path d="M84 62 L88 48 M116 62 L112 48" stroke={c} strokeWidth="3" />
      <path d="M90 64 Q100 74 110 64" fill="none" stroke={a} strokeWidth="2" />
    </>
  ),
  coord: (c, a, pid) => (
    <>
      <path d="M70 62 L130 62 L152 84 L141 96 L132 88 L130 120 L70 120 L68 88 L59 96 L48 84 Z" fill={c} />
      <path d="M70 62 L130 62 L152 84 L141 96 L132 88 L130 120 L70 120 L68 88 L59 96 L48 84 Z" fill={`url(#motif-${pid})`} />
      <path d="M72 126 L128 126 L134 234 L108 234 L100 152 L92 234 L66 234 Z" fill={c} />
      <path d="M72 126 L128 126 L134 234 L108 234 L100 152 L92 234 L66 234 Z" fill={`url(#motif-${pid})`} />
      <path d="M90 62 L100 76 L110 62" fill="none" stroke={a} strokeWidth="2.5" />
      <rect x="72" y="126" width="56" height="6" fill={a} />
    </>
  ),
};

export default function GarmentArt({ type = "kurti", colors = ["#5b1a33", "#e9c46a"], pid = "x", className = "" }) {
  const [c, a] = colors;
  const draw = shapes[type] || shapes.kurti;
  return (
    <svg className={className} viewBox="0 0 200 260" role="img" aria-label={`${type} illustration`} preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id={`bg-${pid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={a} stopOpacity="0.35" />
          <stop offset="1" stopColor="#fffaf6" />
        </linearGradient>
        <pattern id={`motif-${pid}`} width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="8" cy="8" r="1.6" fill={a} opacity="0.55" />
          <path d="M0 0 L3 3 M16 16 L13 13" stroke={a} strokeWidth="0.6" opacity="0.4" />
        </pattern>
      </defs>
      <rect width="200" height="260" fill={`url(#bg-${pid})`} />
      {/* hanger */}
      <path d="M100 30 C100 22 108 22 108 28 C108 33 100 34 100 40" fill="none" stroke="#9a8478" strokeWidth="2" strokeLinecap="round" />
      <path d="M100 40 L62 60 L138 60 Z" fill="none" stroke="#9a8478" strokeWidth="2" strokeLinejoin="round" />
      {draw(c, a, pid)}
    </svg>
  );
}
