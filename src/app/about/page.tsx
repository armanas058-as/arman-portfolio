import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/config/site";
import { aboutCopy, portrait } from "@/data/about";
import { skillGroups } from "@/data/skills";
import { RotatingSeal } from "@/components/ui/RotatingSeal";
import { SocialIcons } from "@/components/ui/SocialIcons";
import { RollingText } from "@/components/ui/RollingText";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Arman Shaikh — Mumbai-based graphic designer with 2.5 years of commercial experience across e-commerce, branding, print, and AI-assisted visuals.",
};

export default function AboutPage() {
  return (
    <div className="bg-obsidian pt-[60px] text-white">
      {/* Hero intro */}
      <section className="px-4 py-16 sm:px-6 md:py-24">
        <div className="mx-auto grid max-w-[1380px] gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="relative aspect-square w-full overflow-hidden border border-white/15 bg-charcoal">
              <Image
                src={portrait.src ?? "/images/about/portrait.jpg"}
                alt={portrait.alt}
                fill
                priority
                sizes="(min-width: 768px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="mt-4 flex justify-between border-t border-white/15 pt-3">
              <span className="v-mono-xs text-white">{site.name}</span>
              <span className="v-mono-xs text-neon">{site.location}</span>
            </div>
          </div>

          <div className="md:col-span-7">
            <p className="v-mono-xs text-neon">{aboutCopy.eyebrow}</p>
            <h1 className="v-section mt-3 text-white">
              WHERE COMMERCIAL CRAFT MEETS AI-ASSISTED IMAGE-MAKING.
            </h1>

            <div className="mt-8 space-y-4">
              {aboutCopy.intro.map((p, i) => (
                <p key={i} className={i === 0 ? "text-[1.18rem] font-semibold leading-snug text-white/95" : "text-[1rem] leading-relaxed text-mute"}>
                  {p}
                </p>
              ))}
            </div>

            <div className="mt-10 border-t border-white/20 pt-6">
              <p className="v-mono-xs text-neon">EXPERIENCE &amp; AVAILABILITY</p>
              {aboutCopy.experience.map((exp) => (
                <div key={exp.company} className="mt-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-white/15 pb-4">
                  <div>
                    <p className="font-sans text-xl font-bold text-white">{exp.role}</p>
                    <p className="text-[0.95rem] text-mute">
                      {exp.company} · {exp.location}
                    </p>
                  </div>
                  <span className="v-mono-xs text-white/80">{exp.period}</span>
                </div>
              ))}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                <span className="v-mono-xs text-neon">{site.availability}</span>
                <SocialIcons variant="dark" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="bg-coolgray px-4 py-16 text-obsidian sm:px-6 md:py-24">
        <div className="mx-auto grid max-w-[1380px] gap-8 md:grid-cols-3">
          {aboutCopy.pillars.map((pillar, i) => (
            <div key={pillar.title} className="border-t-4 border-obsidian bg-offwhite p-6">
              <span className="v-mono text-dim">0{i + 1}</span>
              <h2 className="v-h4 mt-3 text-obsidian">{pillar.title}</h2>
              <p className="mt-4 text-[0.98rem] leading-relaxed text-obsidian/80">{pillar.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Toolkit + seal */}
      <section className="bg-offwhite px-4 py-16 text-obsidian sm:px-6 md:py-24">
        <div className="mx-auto grid max-w-[1380px] items-center gap-12 md:grid-cols-12">
          <div className="flex justify-center md:col-span-4">
            <RotatingSeal />
          </div>
          <div className="grid gap-6 md:col-span-8 md:grid-cols-2">
            {skillGroups.map((g) => (
              <div key={g.id} className="border border-obsidian/20 bg-white p-6 last:md:col-span-2">
                <p className="v-mono-xs text-dim">{g.title}</p>
                <p className="mt-1 text-[0.9rem] font-semibold text-obsidian/75">{g.caption}</p>
                <ul className="mt-4 space-y-2">
                  {g.items.map((item) => (
                    <li key={item.name} className="border-t border-obsidian/10 pt-2 text-[0.9rem]">
                      <span className="font-bold">{item.name}</span>
                      {item.level ? <span className="v-mono-xs ml-2 text-dim">({item.level})</span> : null}
                      <span className="block text-obsidian/70">{item.note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mx-auto mt-14 flex max-w-[1380px] flex-wrap items-center justify-between gap-6 border-t-2 border-obsidian pt-8">
          <p className="v-h4 text-obsidian">HAVE A PROJECT IN MIND?</p>
          <Link href="/contact" className="v-nav bg-obsidian px-6 py-3.5 text-neon hover:bg-neon hover:text-obsidian">
            <RollingText label="GET IN TOUCH >>" />
          </Link>
        </div>
      </section>
    </div>
  );
}
