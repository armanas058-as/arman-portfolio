export function RotatingSeal({ className = "" }: { className?: string }) {
  return (
    <div className={`relative flex aspect-square w-full max-w-[340px] items-center justify-center overflow-hidden sm:max-w-[420px] ${className}`}>
      <svg viewBox="0 0 360 360" className="spin-slow h-full w-full" aria-hidden>
        <defs>
          <path id="sealRing" d="M 180, 180 m -134, 0 a 134,134 0 1,1 268,0 a 134,134 0 1,1 -268,0" />
        </defs>
        <circle cx="180" cy="180" r="158" fill="none" stroke="#050609" strokeOpacity="0.16" strokeWidth="1" />
        <circle cx="180" cy="180" r="110" fill="none" stroke="#050609" strokeOpacity="0.16" strokeWidth="1" />
        <text
          fill="#050609"
          fontSize="14.5"
          fontWeight="700"
          letterSpacing="4.6"
          style={{ fontFamily: "var(--font-mono)", textTransform: "uppercase" }}
        >
          <textPath href="#sealRing" startOffset="0%">
            ARMAN SHAIKH • BEYOND THE FRAME • MUMBAI INDIA • 2026 •
          </textPath>
        </text>
      </svg>

      {/* Center geometric frame mark */}
      <div className="pointer-events-none absolute grid size-28 place-items-center md:size-36">
        <svg viewBox="0 0 120 120" className="h-full w-full" fill="none" aria-hidden>
          <rect x="14" y="14" width="92" height="92" stroke="#050609" strokeWidth="2.5" />
          <rect x="34" y="34" width="52" height="52" stroke="#050609" strokeWidth="1.5" />
          <line x1="14" y1="60" x2="106" y2="60" stroke="#050609" strokeOpacity="0.35" strokeWidth="1" />
          <line x1="60" y1="14" x2="60" y2="106" stroke="#050609" strokeOpacity="0.35" strokeWidth="1" />
          <rect x="53" y="53" width="14" height="14" fill="#81ff28" stroke="#050609" strokeWidth="1.5" />
        </svg>
      </div>
    </div>
  );
}
