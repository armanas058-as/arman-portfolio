export function TickRulerVertical({
  className = "",
  colorClass = "text-white/50",
  widthClass = "w-[72px] lg:w-[100px]",
  dense = false,
}: {
  className?: string;
  colorClass?: string;
  widthClass?: string;
  dense?: boolean;
}) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none select-none ${widthClass} ${dense ? "tick-ruler-v-dense" : "tick-ruler-v"} ${colorClass} ${className}`}
    />
  );
}

export function TickRulerHorizontal({
  className = "",
  colorClass = "text-obsidian",
  heightClass = "h-12 md:h-[60px]",
}: {
  className?: string;
  colorClass?: string;
  heightClass?: string;
}) {
  return <div aria-hidden className={`pointer-events-none w-full select-none tick-ruler-h ${heightClass} ${colorClass} ${className}`} />;
}
