/** Android robot logo (green head and body), drawn as inline SVG so it needs no image file */
export default function AndroidIcon({ size = 28, className = '' }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" className={className}>
      <g fill="#3DDC84">
        {/* head */}
        <path d="M10 22a14 14 0 0 1 28 0z" />
        {/* body */}
        <rect x="10" y="24.5" width="28" height="15" rx="3" />
        {/* arms */}
        <rect x="3.5" y="24.5" width="4.5" height="12" rx="2.25" />
        <rect x="40" y="24.5" width="4.5" height="12" rx="2.25" />
        {/* legs */}
        <rect x="16" y="37" width="5" height="8" rx="2.5" />
        <rect x="27" y="37" width="5" height="8" rx="2.5" />
        {/* antennas */}
        <path d="M14.5 6.5l3.2 5" stroke="#3DDC84" strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d="M33.5 6.5l-3.2 5" stroke="#3DDC84" strokeWidth="2" strokeLinecap="round" fill="none" />
      </g>
      {/* eyes */}
      <circle cx="18" cy="15.5" r="1.7" fill="#0B2A30" />
      <circle cx="30" cy="15.5" r="1.7" fill="#0B2A30" />
    </svg>
  )
}
