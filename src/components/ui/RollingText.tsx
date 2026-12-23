"use client";

export function RollingText({ label, className = "" }: { label: string; className?: string }) {
  return (
    <span className={`group/roll relative inline-flex h-[1.15em] overflow-hidden whitespace-nowrap align-middle ${className}`}>
      <span className="block transition-transform duration-300 ease-[var(--ease-expo)] group-hover/roll:-translate-y-full">
        <span className="block leading-[1.15em]">{label}</span>
        <span aria-hidden className="block leading-[1.15em]">
          {label}
        </span>
      </span>
    </span>
  );
}
