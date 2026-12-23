"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { categories, projects } from "@/data/projects";
import type { Category } from "@/data/types";
import { InViewVideo } from "@/components/media/InViewVideo";
import { TickRulerVertical } from "@/components/ui/TickRuler";
import { RollingText } from "@/components/ui/RollingText";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function WorkVertical() {
  const [filter, setFilter] = useState<Category | "All">("All");
  const rootRef = useRef<HTMLDivElement>(null);

  const chips: (Category | "All")[] = ["All", ...categories.filter((c) => projects.some((p) => p.category === c))];
  const list = projects
    .map((p, i) => ({ p, i }))
    .filter(({ p }) => filter === "All" || p.category === filter);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        {
          desktop: "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
          reduced: "(prefers-reduced-motion: reduce)",
        },
        (ctx) => {
          if (ctx.conditions!.reduced || !ctx.conditions!.desktop) return;
          gsap.utils.toArray<HTMLElement>(".work-media-scale").forEach((el) => {
            gsap.fromTo(
              el,
              { scale: 1.18 },
              {
                scale: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: el,
                  start: "top bottom",
                  end: "top 35%",
                  scrub: 0.6,
                },
              },
            );
          });
        },
      );
      return () => mm.revert();
    },
    { scope: rootRef, dependencies: [filter], revertOnUpdate: true },
  );

  return (
    <div ref={rootRef} className="bg-offwhite pt-[60px] text-obsidian">
      {/* Top index bar + category filters */}
      <div className="border-b border-obsidian/20 px-4 py-10 sm:px-6 md:py-14">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="v-mono-xs text-dim">WORK INDEX · ALL PROJECTS</p>
            <h1 className="v-display mt-2 text-obsidian">WORK ({String(projects.length).padStart(2, "0")})</h1>
          </div>
          <p className="v-body max-w-md text-obsidian/75">
            Commercial design across branding, e-commerce listings, print collateral, key art, social campaigns, and
            clearly labelled AI-assisted visuals.
          </p>
        </div>

        <div role="group" aria-label="Filter projects by category" className="mt-8 flex flex-wrap gap-2">
          {chips.map((c) => {
            const count = c === "All" ? projects.length : projects.filter((p) => p.category === c).length;
            const on = filter === c;
            return (
              <button
                key={c}
                type="button"
                aria-pressed={on}
                onClick={() => setFilter(c)}
                className={`v-mono-xs border px-3.5 py-2 transition-colors ${
                  on
                    ? "border-obsidian bg-neon font-bold text-obsidian"
                    : "border-obsidian/25 bg-white text-obsidian/75 hover:border-obsidian hover:text-obsidian"
                }`}
              >
                {c} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Stacked Vertical project rows */}
      <div className="divide-y divide-obsidian/20">
        {list.map(({ p, i }) => {
          const num = String(i + 1).padStart(2, "0");
          const isVideo = p.cover.kind === "video";
          return (
            <Link key={p.slug} href={`/work/${p.slug}`} className="group relative block border-obsidian/20">
              {/* Desktop 2-column split + center tick ruler + full #81FF28 left fill on hover */}
              <div className="hidden min-h-[620px] grid-cols-12 md:grid lg:min-h-[660px]">
                {/* Left column: #f2f2f2 -> #81ff28 on hover */}
                <div className="relative col-span-5 flex flex-col justify-between bg-offwhite p-8 transition-colors duration-300 group-hover:bg-neon lg:p-12">
                  <div className="flex items-center justify-between">
                    <span className="v-mono-xs text-obsidian">({num} / PROJECT)</span>
                    {p.aiAssisted && (
                      <span className="v-mono-xs bg-obsidian px-2 py-0.5 font-bold text-neon">AI-ASSISTED</span>
                    )}
                  </div>

                  <div className="my-auto py-8">
                    <h2 className="v-h3 text-obsidian">{p.title}</h2>
                    <p className="v-mono-xs mt-4 text-obsidian/80">{p.summary}</p>
                  </div>

                  <div className="flex items-end justify-between gap-4">
                    <div className="border-l-[4px] border-obsidian pl-3 py-1">
                      <p className="v-mono-xs font-bold text-obsidian">{p.client ?? "Self-initiated"}</p>
                      <p className="v-mono-xs text-obsidian/75">
                        {p.category}
                        {p.year ? ` · ${p.year}` : ""}
                      </p>
                    </div>
                    <span className="v-nav bg-obsidian px-3 py-1.5 text-neon">
                      <RollingText label="OPEN >>" />
                    </span>
                  </div>
                </div>

                {/* Center tick ruler */}
                <div className="col-span-1 flex justify-center bg-offwhite transition-colors duration-300 group-hover:bg-neon">
                  <TickRulerVertical className="h-full" colorClass="text-obsidian/65" />
                </div>

                {/* Right media panel preserving original aspect ratio cleanly */}
                <div className="relative col-span-6 flex items-center justify-center overflow-hidden bg-obsidian p-6 lg:p-10">
                  <div className="work-media-scale relative h-full w-full overflow-hidden">
                    {isVideo && p.cover.src ? (
                      <InViewVideo src={p.cover.src} poster={p.cover.poster} label={p.cover.alt} />
                    ) : p.cover.src ? (
                      <Image
                        src={p.cover.src}
                        alt={p.cover.alt}
                        fill
                        sizes="50vw"
                        priority={i < 2}
                        className="object-contain transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-[1.04]"
                      />
                    ) : null}
                  </div>
                </div>
              </div>

              {/* Mobile card matching vertical.framer.media mobile /work */}
              <div className="relative flex min-h-[460px] flex-col justify-between overflow-hidden bg-obsidian p-5 text-white md:hidden">
                <div className="absolute inset-0">
                  {isVideo && p.cover.src ? (
                    <InViewVideo src={p.cover.src} poster={p.cover.poster} label={p.cover.alt} />
                  ) : p.cover.src ? (
                    <Image src={p.cover.src} alt={p.cover.alt} fill sizes="100vw" priority={i < 2} className="object-cover" />
                  ) : null}
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/60 to-obsidian/35" />
                </div>

                <div className="relative z-10 flex items-center justify-between">
                  <span className="v-mono-xs text-neon">({num} / PROJECT)</span>
                  {p.aiAssisted && <span className="v-mono-xs bg-neon px-2 py-0.5 font-bold text-obsidian">AI-ASSISTED</span>}
                </div>

                <div className="relative z-10 mt-auto">
                  <h2 className="v-h3 text-white">{p.title}</h2>
                  <p className="mt-2 text-[0.9rem] leading-snug text-white/80">{p.summary}</p>
                  <div className="mt-4 flex items-center justify-between border-l-[3px] border-white pl-3">
                    <div className="v-mono-xs text-white/85">
                      <p>{p.client ?? "Self-initiated"}</p>
                      <p>{p.category}</p>
                    </div>
                    <span className="v-mono-xs text-neon">VIEW →</span>
                  </div>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
