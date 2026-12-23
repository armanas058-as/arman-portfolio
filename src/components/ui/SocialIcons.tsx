import { site } from "@/config/site";

export function SocialIcons({ variant = "dark" }: { variant?: "dark" | "light" }) {
  const cls =
    variant === "dark"
      ? "grid size-10 place-items-center border border-white/25 text-white transition-colors hover:border-neon hover:bg-neon hover:text-obsidian"
      : "grid size-10 place-items-center border border-obsidian/30 text-obsidian transition-colors hover:border-obsidian hover:bg-obsidian hover:text-neon";

  return (
    <div className="flex flex-wrap gap-2.5">
      <a href={`mailto:${site.contact.email}`} aria-label="Email" title={site.contact.email} className={cls}>
        <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="3" y="5" width="18" height="14" />
          <path d="m3 7 9 6 9-6" />
        </svg>
      </a>
      <a href={site.contact.behance} target="_blank" rel="noopener noreferrer" aria-label="Behance" title="Behance" className={cls}>
        <span className="font-mono text-[11px] font-bold">Bē</span>
      </a>
      <a href={site.contact.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn" className={cls}>
        <span className="font-mono text-[11px] font-bold">in</span>
      </a>
      <a href={`tel:${site.contact.phone.replace(/\s+/g, "")}`} aria-label="Phone" title={site.contact.phone} className={cls}>
        <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
        </svg>
      </a>
      <a href={site.contact.cv} download aria-label="Download CV" title="Download CV (PDF)" className={cls}>
        <span className="font-mono text-[10px] font-bold">CV</span>
      </a>
    </div>
  );
}
