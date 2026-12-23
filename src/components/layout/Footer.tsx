"use client";

import Link from "next/link";
import { useState } from "react";
import { navigation, site } from "@/config/site";
import { TickRulerHorizontal } from "@/components/ui/TickRuler";
import { RollingText } from "@/components/ui/RollingText";

export function Footer() {
  const [copied, setCopied] = useState<string | null>(null);
  const year = new Date().getFullYear();

  function copy(value: string, label: string) {
    navigator.clipboard?.writeText(value).catch(() => {});
    setCopied(label);
    window.setTimeout(() => setCopied(null), 1800);
  }

  return (
    <footer className="relative z-20 overflow-hidden bg-neon text-obsidian">
      {/* Top 60px tick-mark strip */}
      <TickRulerHorizontal colorClass="text-obsidian/80" heightClass="h-10 md:h-[58px]" />

      {/* Massive subtle darker-green name banner */}
      <div className="px-4 pt-4 sm:px-6 md:pt-8">
        <p
          aria-hidden
          className="select-none whitespace-nowrap font-sans text-[12.6vw] font-black leading-[0.86] tracking-[-0.06em] text-[#5fb81e]"
        >
          {site.name}
        </p>
      </div>

      {/* Middle 4-column info grid */}
      <div className="mt-10 grid gap-8 px-4 sm:px-6 md:mt-16 md:grid-cols-4 md:gap-6">
        {/* Col 1: Click-to-copy contact */}
        <div className="border-l-[4px] border-obsidian pl-4">
          <p className="v-mono-xs mb-3 text-obsidian/70">Direct Contact {copied ? `· ${copied} copied` : "(click to copy)"}</p>
          <button
            type="button"
            onClick={() => copy(site.contact.phone, "Phone")}
            className="block text-left text-[0.95rem] font-bold tracking-[-0.03em] hover:underline"
          >
            {site.contact.phone}
          </button>
          <button
            type="button"
            onClick={() => copy(site.contact.email, "Email")}
            className="mt-1 block text-left text-[0.95rem] font-bold tracking-[-0.03em] hover:underline"
          >
            {site.contact.email}
          </button>
        </div>

        {/* Col 2: Location & status */}
        <div className="text-[0.95rem] font-bold leading-snug tracking-[-0.03em]">
          <p>{site.location}</p>
          <p>{site.experience} commercial experience</p>
          <p>Kamal Product Co (Aug 2024 – Present)</p>
          <p className="mt-1 text-obsidian/75">{site.availability}</p>
        </div>

        {/* Col 3: Navigation */}
        <nav aria-label="Footer navigation" className="border-l-[4px] border-obsidian pl-4">
          <ul className="space-y-1.5">
            {[{ label: "HOME", href: "/" }, ...navigation].map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="v-nav inline-block text-obsidian hover:opacity-70">
                  <RollingText label={item.label} />
                </Link>
              </li>
            ))}
            <li>
              <a href={site.contact.cv} download className="v-nav inline-block text-obsidian hover:opacity-70">
                <RollingText label="DOWNLOAD CV" />
              </a>
            </li>
          </ul>
        </nav>

        {/* Col 4: Socials */}
        <div>
          <ul className="space-y-1.5">
            <li>
              <a
                href={site.contact.behance}
                target="_blank"
                rel="noopener noreferrer"
                className="v-nav inline-block text-obsidian hover:opacity-70"
              >
                <RollingText label="BEHANCE" />
              </a>
            </li>
            <li>
              <a
                href={site.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="v-nav inline-block text-obsidian hover:opacity-70"
              >
                <RollingText label="LINKEDIN" />
              </a>
            </li>
            <li>
              <a href={`mailto:${site.contact.email}`} className="v-nav inline-block text-obsidian hover:opacity-70">
                <RollingText label="EMAIL" />
              </a>
            </li>
            <li>
              <a
                href={site.contact.cv}
                target="_blank"
                rel="noopener noreferrer"
                className="v-nav inline-block text-obsidian hover:opacity-70"
              >
                <RollingText label="VIEW CV PDF" />
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Massive solid black bottom display wordmark */}
      <div className="mt-10 px-2 sm:px-4 md:mt-14">
        <p
          aria-hidden
          className="select-none whitespace-nowrap text-center font-sans text-[9.1vw] font-black uppercase leading-[0.84] tracking-[-0.065em] text-obsidian"
        >
          BEYOND THE FRAME
        </p>
      </div>

      {/* Bottom copyright & scroll-to-top bar */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-obsidian/20 px-4 py-4 sm:px-6">
        <p className="v-mono-xs text-obsidian/85">
          © {year} {site.name}. All work, all rights.
        </p>
        <a
          href="#top"
          aria-label="Scroll back to top"
          className="grid size-8 place-items-center border border-obsidian font-mono text-sm font-bold text-obsidian transition-colors hover:bg-obsidian hover:text-neon"
        >
          ↑
        </a>
        <p className="v-mono-xs text-obsidian/85">
          {site.concept} · {site.location}
        </p>
      </div>
    </footer>
  );
}
