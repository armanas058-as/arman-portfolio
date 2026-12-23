/**
 * An art-directed, clearly labelled placeholder.
 * It is never presented as finished work: it always reads "Placeholder"
 * and shows the path where the real asset should be added.
 */
type Props = {
  label: string;
  expectedPath?: string;
  variant?: number;
  video?: boolean;
  className?: string;
};

export function Placeholder({ label, expectedPath, variant = 0, video = false, className = "" }: Props) {
  const v = Math.abs(variant) % 5;
  return (
    <div
      role="img"
      aria-label={`Placeholder — ${label}`}
      className={`relative h-full w-full overflow-hidden bg-charcoal ${className}`}
    >
      {/* fine construction grid */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.55]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgb(242 241 237 / 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgb(242 241 237 / 0.05) 1px, transparent 1px)",
          backgroundSize: "8.333% 8.333%",
        }}
      />
      <svg
        aria-hidden
        viewBox="0 0 400 400"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full transition-transform duration-[1.4s] ease-[var(--ease-expo)] group-hover:scale-[1.06]"
        fill="none"
      >
        <Composition v={v} />
      </svg>

      {video && (
        <div aria-hidden className="absolute inset-0 grid place-items-center">
          <div className="grid size-16 place-items-center rounded-full border border-line-strong">
            <svg viewBox="0 0 24 24" className="ml-1 size-5 fill-paper/80">
              <path d="M7 4.5v15l12-7.5z" />
            </svg>
          </div>
        </div>
      )}

      <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4 sm:p-5">
        <span className="text-label flex items-center gap-2 text-lime">
          <span className="size-1.5 rounded-full bg-lime" />
          {video ? "Video placeholder" : "Placeholder"}
        </span>
      </div>
      <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
        <p className="text-label text-paper/70">{label}</p>
        {expectedPath && (
          <p className="mt-1 truncate font-mono text-[10px] tracking-tight text-paper/35">{expectedPath}</p>
        )}
      </div>
    </div>
  );
}

function Composition({ v }: { v: number }) {
  const stroke = "rgb(242 241 237 / 0.16)";
  const strong = "rgb(242 241 237 / 0.3)";
  const lime = "#C4F36B";
  switch (v) {
    case 0:
      return (
        <g>
          <rect x="110" y="90" width="180" height="220" stroke={strong} />
          <circle cx="250" cy="200" r="110" stroke={stroke} />
          <circle cx="250" cy="200" r="64" stroke={stroke} />
          <line x1="0" y1="200" x2="400" y2="200" stroke={stroke} />
          <rect x="282" y="132" width="10" height="10" fill={lime} />
        </g>
      );
    case 1:
      return (
        <g>
          <ellipse cx="200" cy="200" rx="160" ry="60" stroke={strong} transform="rotate(-24 200 200)" />
          <ellipse cx="200" cy="200" rx="120" ry="120" stroke={stroke} />
          <ellipse cx="200" cy="200" rx="160" ry="40" stroke={stroke} transform="rotate(38 200 200)" />
          <circle cx="306" cy="148" r="5" fill={lime} />
        </g>
      );
    case 2:
      return (
        <g>
          <rect x="70" y="70" width="260" height="260" stroke={stroke} />
          <rect x="130" y="130" width="140" height="140" stroke={strong} transform="rotate(12 200 200)" />
          <line x1="70" y1="70" x2="330" y2="330" stroke={stroke} />
          <line x1="330" y1="70" x2="70" y2="330" stroke={stroke} />
          <line x1="130" y1="330" x2="270" y2="330" stroke={lime} strokeWidth="2" />
        </g>
      );
    case 3:
      return (
        <g>
          {[40, 80, 120, 160].map((r) => (
            <path key={r} d={`M ${200 - r} 320 A ${r} ${r} 0 0 1 ${200 + r} 320`} stroke={r === 120 ? strong : stroke} />
          ))}
          <line x1="20" y1="320" x2="380" y2="320" stroke={strong} />
          <circle cx="200" cy="160" r="5" fill={lime} />
        </g>
      );
    default:
      return (
        <g>
          <rect x="90" y="60" width="150" height="190" stroke={strong} />
          <rect x="160" y="150" width="150" height="190" stroke={stroke} />
          <line x1="90" y1="60" x2="310" y2="340" stroke={stroke} />
          <rect x="232" y="242" width="16" height="16" stroke={lime} />
        </g>
      );
  }
}
