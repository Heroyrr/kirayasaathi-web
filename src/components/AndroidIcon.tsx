/** the green Android icon used on the download buttons (same as the preview) */
export default function AndroidIcon({ size = 24 }: { size?: number }) {
  return (
    <i className="ai" aria-hidden="true">
      <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
        <g fill="#3DDC84">
          <path d="M10 22a14 14 0 0 1 28 0z" />
          <rect x="10" y="24.5" width="28" height="15" rx="3" />
          <rect x="3.5" y="24.5" width="4.5" height="12" rx="2.25" />
          <rect x="40" y="24.5" width="4.5" height="12" rx="2.25" />
          <rect x="16" y="37" width="5" height="8" rx="2.5" />
          <rect x="27" y="37" width="5" height="8" rx="2.5" />
          <path d="M14.5 6.5l3.2 5M33.5 6.5l-3.2 5" stroke="#3DDC84" strokeWidth="2" strokeLinecap="round" fill="none" />
        </g>
        <circle cx="18" cy="15.5" r="1.7" fill="#0B2A30" />
        <circle cx="30" cy="15.5" r="1.7" fill="#0B2A30" />
      </svg>
    </i>
  )
}
