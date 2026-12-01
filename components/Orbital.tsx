// STUDY NOTE: the art is plain SVG (circles with dashed strokes), so it stays
// sharp at any size and needs no photographs. The numbers below are the design.
const RINGS = [
  { r: 340, opacity: 0.1, dash: "1500 637", offset: -120, seconds: 160 },
  { r: 280, opacity: 0.16, dash: "1200 560", offset: -700, seconds: 120 },
  { r: 218, opacity: 0.3, dash: "980 390", offset: -300, seconds: 90 },
];

export default function Orbital({ className = "", withMark = false }: { className?: string; withMark?: boolean }) {
  return (
    <svg viewBox="0 0 800 800" fill="none" aria-hidden="true" className={className}>
      <path d="M400 20V780M20 400H780" stroke="#f0e7d5" strokeOpacity="0.05" />
      {RINGS.map((ring) => (
        <g key={ring.r} className="orbit" style={{ animationDuration: `${ring.seconds}s` }}>
          <circle
            cx="400" cy="400" r={ring.r}
            stroke="#f0e7d5" strokeOpacity={ring.opacity} strokeWidth="1.5"
            strokeDasharray={ring.dash} strokeDashoffset={ring.offset} strokeLinecap="round"
          />
          {ring.r !== 218 && <circle cx="400" cy={400 - ring.r} r={ring.r === 340 ? 6 : 8} fill="#caac4b" />}
        </g>
      ))}
      {withMark && <image href="/mark-light.png" x="255" y="240" width="290" height="319" />}
    </svg>
  );
}
