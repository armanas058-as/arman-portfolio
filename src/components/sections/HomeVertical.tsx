"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { site } from "@/config/site";
import { aboutCopy, portrait } from "@/data/about";
import { labProcess } from "@/data/lab";
import { skillGroups } from "@/data/skills";
import { projects } from "@/data/projects";
import { InViewVideo } from "@/components/media/InViewVideo";
import { TickRulerVertical } from "@/components/ui/TickRuler";
import { RotatingSeal } from "@/components/ui/RotatingSeal";
import { RollingText } from "@/components/ui/RollingText";
import { SocialIcons } from "@/components/ui/SocialIcons";
import { ScrollLitStatement } from "@/components/motion/RevealText";
import { SplitCurtainReveal } from "@/components/motion/SplitCurtainReveal";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const heroPhases = [
  { num: "001", label: "PHASE/BRIEF" },
  { num: "002", label: "PHASE/PROMPT" },
  { num: "003", label: "PHASE/CRAFT" },
  { num: "004", label: "PHASE/DELIVER" },
];

const heroIndexItems = [
  "E-COMMERCE DESIGN",
  "BRAND IDENTITY",
  "PRINT & PACKAGING",
  "SOCIAL & KEY ART",
  "AI VISUAL & VIDEO",
];

/** Six genuine vertical/portrait works matching container ratios without distortion. */
const galleryFrames = [
  {
    slug: "tv-series-key-art",
    src: "/images/work/tv-series-key-art/trust-trap-poster.jpg",
    caption: "The Trust Trap (Key Art)",
    aspect: "aspect-[2/3]",
    offset: "md:mt-0",
    col: 0,
  },
  {
    slug: "genius-of-birds-cover",
    src: "/images/work/genius-of-birds-cover/front.jpg",
    caption: "The Genius of Birds (Cover)",
    aspect: "aspect-[904/1280]",
    offset: "md:mt-16",
    col: 1,
  },
  {
    slug: "print-identity-business-cards",
    src: "/images/work/print-identity-business-cards/nyko-banner-vertical.jpg",
    caption: "NYKO Showroom Flex (Print)",
    aspect: "aspect-[1728/2073]",
    offset: "md:mt-6",
    col: 2,
  },
  {
    slug: "tv-series-key-art",
    src: "/images/work/tv-series-key-art/ting-poster.jpg",
    caption: "TING (Key Art)",
    aspect: "aspect-[2/3]",
    offset: "md:mt-8",
    col: 0,
  },
  {
    slug: "ayka-print-catalogues",
    src: "/images/work/ayka-print-catalogues/cat-comforter-01.jpg",
    caption: "AYKA Comforter Catalogue (2025)",
    aspect: "aspect-[1064/1400]",
    offset: "md:mt-0",
    col: 1,
  },
  {
    slug: "festival-social-posts",
    src: "/images/work/festival-social-posts/post-09.jpg",
    caption: "Karwa Chauth Creative (Social)",
    aspect: "aspect-[4/5]",
    offset: "md:mt-14",
    col: 2,
  },
];

const featuredArtifacts = [
  {
    id: "I",
    label: "ARTIFACT—I",
    title: "GUIDELINES DECK",
    src: "/images/work/timbercraft-brand-identity/guide-01.jpg",
    preview: "/images/work/timbercraft-brand-identity/guide-10.jpg",
  },
  {
    id: "II",
    label: "ARTIFACT—II",
    title: "MONOGRAM ANATOMY",
    src: "/images/work/timbercraft-brand-identity/guide-09.jpg",
    preview: "/images/work/timbercraft-brand-identity/guide-02.jpg",
  },
  {
    id: "III",
    label: "ARTIFACT—III",
    title: "BUSINESS STATIONERY",
    src: "/images/work/timbercraft-brand-identity/card-front.jpg",
    preview: "/images/work/timbercraft-brand-identity/guide-05.jpg",
  },
];

const disciplineRows = [
  {
    num: "001",
    mod: "MOD — I/AS",
    title: "E-COMMERCE DESIGN",
    desc: "Amazon & Flipkart product listing systems, feature call-outs, comparison tables, and ergonomic diagrams.",
  },
  {
    num: "002",
    mod: "MOD — II/AS",
    title: "BRAND & VISUAL IDENTITY",
    desc: "Monograms, brand guidelines decks, colour palettes, packaging seals, and business stationery.",
  },
  {
    num: "003",
    mod: "MOD — III/AS",
    title: "PRINT & LARGE-FORMAT",
    desc: "4-fold brochures, multi-page catalogues, book covers, hang tags, and 38–76 ft showroom fascia banners.",
  },
  {
    num: "004",
    mod: "MOD — IV/AS",
    title: "SOCIAL MEDIA & KEY ART",
    desc: "Festive brand campaigns, TV series vertical posters, 16:9 OTT banners, and high-contrast thumbnails.",
  },
  {
    num: "005",
    mod: "MOD — V/AS",
    title: "AI VISUAL & VIDEO",
    desc: "Prompt-driven hero banners and short product motion clips — refined in Photoshop and clearly labelled AI-assisted.",
  },
];

export function HomeVertical() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeArtifact, setActiveArtifact] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          desktop: "(min-width: 1200px) and (prefers-reduced-motion: no-preference)",
          mobile: "(max-width: 1199.98px) and (prefers-reduced-motion: no-preference)",
          reduced: "(prefers-reduced-motion: reduce)",
        },
        (ctx) => {
          const { desktop, reduced } = ctx.conditions!;
          if (reduced) return;

          // ── 01. HERO ENTRANCE TIMELINE (matching vertical.framer.media) ──
          const heroTl = gsap.timeline({ defaults: { ease: "power4.out" } });
          heroTl
            .fromTo(".hero-portrait", { scale: 1.09, autoAlpha: 0.35 }, { scale: 1, autoAlpha: 1, duration: 1.15 }, 0)
            .fromTo(".hero-bey", { x: 260, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 1.0 }, 0.05)
            .fromTo(".hero-ond", { y: -180, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.0 }, 0.1)
            .fromTo(".hero-frame", { x: -260, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 1.0 }, 0.12)
            .fromTo(".hero-quote-line", { x: -120, autoAlpha: 0 }, { x: 0, autoAlpha: 1, stagger: 0.08, duration: 0.85 }, 0.18)
            .fromTo(
              ".hero-author-bar",
              { scaleY: 0, transformOrigin: "center top" },
              { scaleY: 1, duration: 0.7, ease: "power3.out" },
              0.25,
            )
            .fromTo(".hero-phase", { x: -60, autoAlpha: 0 }, { x: 0, autoAlpha: 1, stagger: 0.07, duration: 0.75 }, 0.22)
            .fromTo(".hero-idx", { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7 }, 0.35);

          // ── DESKTOP-ONLY SCROLL CHOREOGRAPHY (1200px+) ──
          if (desktop) {
            // Hero split-apart & portrait parallax
            const heroScroll = gsap.timeline({
              scrollTrigger: {
                trigger: ".hero-section",
                start: "top top",
                end: "bottom top",
                scrub: 0.5,
              },
            });
            heroScroll
              .to(".hero-bey", { x: 340, ease: "none" }, 0)
              .to(".hero-frame", { x: -340, ease: "none" }, 0)
              .to(".hero-ond", { scale: 0.32, transformOrigin: "center center", ease: "none" }, 0)
              .to(".hero-portrait", { yPercent: 18, ease: "none" }, 0)
              .to(".hero-watermark", { y: -160, scale: 1.15, opacity: 0.09, ease: "none" }, 0);

            // Staggered parallax across the 3 gallery columns
            gsap.to(".gallery-col-0", {
              y: -30,
              ease: "none",
              scrollTrigger: { trigger: ".gallery-section", start: "top bottom", end: "bottom top", scrub: 0.6 },
            });
            gsap.to(".gallery-col-1", {
              y: -115,
              ease: "none",
              scrollTrigger: { trigger: ".gallery-section", start: "top bottom", end: "bottom top", scrub: 0.6 },
            });
            gsap.to(".gallery-col-2", {
              y: -200,
              ease: "none",
              scrollTrigger: { trigger: ".gallery-section", start: "top bottom", end: "bottom top", scrub: 0.6 },
            });

            // Featured Study right strips subtle horizontal scroll drift
            gsap.to(".study-strip-even", {
              x: -36,
              ease: "none",
              scrollTrigger: { trigger: ".study-section", start: "top bottom", end: "bottom top", scrub: 0.8 },
            });
            gsap.to(".study-strip-odd", {
              x: 24,
              ease: "none",
              scrollTrigger: { trigger: ".study-section", start: "top bottom", end: "bottom top", scrub: 0.8 },
            });

            // Practice Statement 200svh left message scrub across pinned visual
            gsap.fromTo(
              ".practice-msg-1",
              { y: 60 },
              {
                y: -120,
                ease: "none",
                scrollTrigger: {
                  trigger: ".practice-section",
                  start: "top top",
                  end: "center center",
                  scrub: 0.7,
                },
              },
            );

            // Showcase 3D perspective tilt settle
            gsap.fromTo(
              ".showcase-tilt",
              { rotateY: 9, transformPerspective: 700 },
              {
                rotateY: 0,
                transformPerspective: 700,
                ease: "none",
                scrollTrigger: {
                  trigger: ".showcase-section",
                  start: "top 85%",
                  end: "bottom 35%",
                  scrub: 0.8,
                },
              },
            );
          }

          // Process module neon progress lines (all viewports)
          gsap.utils.toArray<HTMLElement>(".module-bar").forEach((bar) => {
            gsap.fromTo(
              bar,
              { scaleX: 0.08, transformOrigin: "left center" },
              {
                scaleX: 1,
                duration: 0.9,
                ease: "power3.out",
                scrollTrigger: { trigger: bar, start: "top 88%", toggleActions: "play none none none" },
              },
            );
          });

          // Work Types 001-005 active scroll-lit rows + tick bars
          gsap.utils.toArray<HTMLElement>(".discipline-row").forEach((row) => {
            const copy = row.querySelector(".discipline-copy");
            const index = row.querySelector(".discipline-index");
            const activeTick = row.querySelector(".discipline-tick-active");
            if (!copy || !index) return;

            gsap.fromTo(
              [copy, index],
              { opacity: 0.3 },
              {
                opacity: 1,
                duration: 0.45,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: row,
                  start: "top 72%",
                  end: "bottom 30%",
                  toggleActions: "play reverse play reverse",
                },
              },
            );
            if (activeTick) {
              gsap.fromTo(
                activeTick,
                { backgroundColor: "#4a4a4a", scaleX: 1 },
                {
                  backgroundColor: "#81ff28",
                  scaleX: 1.6,
                  duration: 0.35,
                  scrollTrigger: {
                    trigger: row,
                    start: "top 72%",
                    end: "bottom 30%",
                    toggleActions: "play reverse play reverse",
                  },
                },
              );
            }
          });

          // Signature bar width reveal
          gsap.fromTo(
            ".signature-rule",
            { scaleX: 0, transformOrigin: "left center" },
            {
              scaleX: 1,
              duration: 1.0,
              ease: "power3.inOut",
              scrollTrigger: { trigger: ".signature-rule", start: "top 85%", toggleActions: "play none none none" },
            },
          );
        },
      );

      let alive = true;
      document.fonts?.ready.then(() => {
        if (alive) ScrollTrigger.refresh();
      });

      return () => {
        alive = false;
        mm.revert();
      };
    },
    { scope: containerRef },
  );

  return (
    <div ref={containerRef}>
      {/* ── 01. HERO (100svh, #050609) ───────────────────────────────────── */}
      <section className="hero-section relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-obsidian px-4 pb-6 pt-[60px] sm:px-6">
        <div className="grain-layer absolute inset-0 opacity-65" aria-hidden />

        {/* Subtle giant background watermark */}
        <p
          aria-hidden
          className="hero-watermark pointer-events-none absolute left-6 top-1/2 -translate-y-1/2 select-none whitespace-nowrap font-sans text-[14vw] font-black uppercase tracking-[-0.06em] text-white/[0.04]"
        >
          BEYOND THE FRAME
        </p>

        {/* Right-aligned editorial portrait */}
        <div className="hero-portrait pointer-events-none absolute inset-y-0 right-0 w-full md:w-[52%]">
          <div className="relative h-full w-full">
            <Image
              src={portrait.src ?? "/images/about/portrait.jpg"}
              alt={portrait.alt}
              fill
              priority
              sizes="(min-width: 768px) 52vw, 100vw"
              className="object-cover object-top opacity-45 grayscale contrast-125 md:opacity-75"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/65 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-obsidian/60" />
          </div>
        </div>

        {/* Top row: stepped display fragment + right manifesto block */}
        <div className="relative z-10 mt-6 grid gap-6 md:mt-10 md:grid-cols-12">
          <div className="md:col-span-6">
            <h1 className="sr-only">
              {site.name} — {site.concept}. {site.role}.
            </h1>
            <p
              aria-hidden
              className="hero-bey select-none font-sans text-[19vw] font-black uppercase leading-[0.82] tracking-[-0.07em] text-neon md:text-[11.2vw]"
            >
              BEY
            </p>
          </div>

          <div className="flex flex-col items-start justify-start md:col-span-6 md:items-end md:text-right">
            <p className="v-h4 max-w-md leading-[0.98]">
              <span className="hero-quote-line block text-neon">I DESIGN VISUALS</span>
              <span className="hero-quote-line block text-white">THAT MAKE PRODUCTS CLEAR</span>
            </p>
            <div className="mt-5 flex items-center gap-3 md:flex-row-reverse">
              <span className="hero-author-bar h-9 w-[4px] bg-neon" aria-hidden />
              <div className="text-left md:text-right">
                <p className="v-mono-xs font-bold text-neon">{site.name}</p>
                <p className="v-mono-xs text-white/80">GRAPHIC DESIGNER / AI CREATOR</p>
              </div>
            </div>
          </div>
        </div>

        {/* Middle stepped neon word + 4-column phase vertical hairlines */}
        <div className="relative z-10 my-6 md:my-auto">
          <div className="grid grid-cols-4 gap-3 md:gap-6">
            {heroPhases.map((p, idx) => (
              <div key={p.num} className="hero-phase relative flex flex-col justify-between border-l border-white/25 pb-16 pl-2.5 pt-2 md:pb-28">
                <span className="v-mono-xs text-white/70">{p.num}</span>
                <div className="mt-auto flex items-center gap-2 pt-10 md:pt-20">
                  <span className={`size-1.5 bg-neon ${idx === 3 ? "pulse-dot" : ""}`} aria-hidden />
                  <span className="v-mono-xs hidden text-white/80 sm:inline">{p.label}</span>
                </div>
              </div>
            ))}
          </div>

          <p
            aria-hidden
            className="hero-ond pointer-events-none -mt-12 select-none text-center font-sans text-[19vw] font-black uppercase leading-[0.82] tracking-[-0.07em] text-neon md:-mt-20 md:text-[11.2vw]"
          >
            OND
          </p>
        </div>

        {/* Bottom row: IDX/AS index + giant bottom-right FRAME */}
        <div className="relative z-10 grid items-end gap-6 md:grid-cols-12">
          <div className="hero-idx flex items-end gap-5 md:col-span-6">
            <div>
              <p className="v-mono-xs text-white/70">IDX/AS</p>
              <p className="font-sans text-[1.6rem] font-black leading-none tracking-[-0.05em] text-neon">2026</p>
            </div>
            <div className="border-l border-white/25 pl-4">
              <ul className="space-y-0.5">
                {heroIndexItems.map((item) => (
                  <li key={item} className="v-mono-xs text-white/85">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-wrap items-end justify-between gap-4 md:col-span-6 md:justify-end">
            <Link
              href="/work"
              className="v-nav inline-flex shrink-0 items-center gap-2 whitespace-nowrap border border-neon bg-neon px-4 py-2.5 text-obsidian transition-colors hover:bg-white md:mr-6"
            >
              <RollingText label="VIEW WORK >>" />
            </Link>
            <p
              aria-hidden
              className="hero-frame select-none font-sans text-[13vw] font-black uppercase leading-[0.82] tracking-[-0.07em] text-neon md:text-[10.5vw]"
            >
              FRAME
            </p>
          </div>
        </div>
      </section>

      {/* ── 02. INTRO (#050609) ───────────────────────────────────────────── */}
      <section className="relative bg-obsidian px-4 pb-20 pt-28 sm:px-6 md:pt-40">
        <div className="grain-layer absolute inset-0 opacity-50" aria-hidden />
        <div className="relative z-10 mx-auto max-w-[1100px]">
          <div className="grid items-center gap-10 md:grid-cols-2 md:gap-12">
            <SplitCurtainReveal scrub className="aspect-[4/3] w-full border border-white/10 bg-charcoal">
              <Image
                src="/images/work/timbercraft-brand-identity/cover.jpg"
                alt="Timbercraft brand guidelines and stationery mockup"
                fill
                sizes="(min-width: 768px) 520px, 100vw"
                className="object-cover"
              />
            </SplitCurtainReveal>
            <div>
              <p className="v-mono-xs mb-4 text-neon">INTRODUCTION · BEYOND THE FRAME</p>
              <h2 className="v-h3 text-white">
                DESIGN IS A CONTROLLED INTERRUPTION. A PRACTICE OF MAKING PRODUCTS CLEAR AT A GLANCE.
              </h2>
            </div>
          </div>

          <div className="mt-16 border-t border-white/15 pt-12 md:mt-24">
            <ScrollLitStatement
              text="I WORK ACROSS E-COMMERCE LISTINGS, BRAND IDENTITY, PRINT COLLATERAL, KEY ART, AND AI-ASSISTED MOTION — COMBINING COMMERCIAL PRECISION WITH GENERATIVE SPEED."
              className="v-statement text-white"
            />
            <div className="mt-10 grid gap-6 md:grid-cols-12">
              <p className="font-sans text-[1.45rem] font-semibold tracking-[-0.04em] text-neon md:col-span-5">
                Commercial craft meets AI exploration.
              </p>
              <p className="v-body text-mute md:col-span-7">
                {aboutCopy.intro[0]} {aboutCopy.intro[1]}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 03. STAGGERED PARALLAX VISUAL GALLERY (#050609) ──────────────── */}
      <section className="gallery-section relative bg-obsidian px-4 pb-24 pt-12 sm:px-6 md:pb-32 md:pt-20">
        <div className="mx-auto max-w-[1380px]">
          <div className="mb-12 flex items-center justify-between border-b border-white/15 pb-4">
            <span className="v-mono-xs text-mute">SELECTED PORTRAIT WORKS / ARCHIVE</span>
            <Link href="/work" className="v-mono-xs text-neon hover:underline">
              OPEN FULL INDEX ({projects.length}) →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 md:grid-cols-3 md:gap-y-16">
            {galleryFrames.map((item, idx) => (
              <div key={`${item.slug}-${idx}`} className={`${item.offset} gallery-col-${item.col}`}>
                <Link href={`/work/${item.slug}`} className="group block">
                  <SplitCurtainReveal className={`w-full border border-white/10 bg-charcoal ${item.aspect}`}>
                    <Image
                      src={item.src}
                      alt={item.caption}
                      fill
                      loading="eager"
                      sizes="(min-width: 768px) 30vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-[1.04]"
                    />
                  </SplitCurtainReveal>
                  <p className="v-mono-xs mt-3 flex items-center justify-between text-mute transition-colors group-hover:text-neon">
                    <span>{item.caption}</span>
                    <span>0{idx + 1}</span>
                  </p>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 04. CONCEPT SPLIT + TICK RULER (100svh, #050609) ─────────────── */}
      <section className="relative grid min-h-[100svh] bg-obsidian md:grid-cols-12">
        {/* Left composition using exact natural-ratio AYKA web visuals + tick ruler */}
        <div className="relative flex flex-col justify-between border-t border-white/15 p-6 md:col-span-6 md:border-t-0 md:p-10">
          <div className="flex flex-1 flex-col justify-between pr-0 md:pr-24">
            <div className="flex items-start justify-between">
              <div>
                <p className="v-mono-xs text-neon">INDX // AI-ASSISTED</p>
                <p className="v-mono-xs mt-1 text-white/75">AYKA — WEB BANNERS</p>
              </div>
              <Link
                href="/work/ayka-web-banners"
                className="v-mono-xs border border-neon px-3 py-1.5 text-neon transition-colors hover:bg-neon hover:text-obsidian"
              >
                OPEN CASE STUDY →
              </Link>
            </div>

            <div className="my-8 space-y-5">
              <div className="relative aspect-[1829/860] w-full overflow-hidden border border-white/15 bg-charcoal">
                <Image
                  src="/images/work/ayka-web-banners/desktop-01.jpg"
                  alt="AYKA champagne satin bed by a lake — AI-assisted website banner"
                  fill
                  sizes="(min-width: 768px) 42vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[4/3] w-full max-w-md overflow-hidden border border-white/15 bg-charcoal">
                <Image
                  src="/images/work/ayka-web-banners/mockup-devices.jpg"
                  alt="AYKA responsive laptop and mobile website banner mockup"
                  fill
                  sizes="(min-width: 768px) 34vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>

            <h2 className="v-section text-white">AI-ASSISTED VISUALS</h2>
          </div>

          <TickRulerVertical
            className="hidden h-full md:absolute md:inset-y-0 md:right-0 md:block"
            colorClass="text-white/50"
          />
        </div>

        {/* Right catalog notes + embedded AI product film */}
        <div className="flex flex-col justify-between border-t border-white/15 p-6 md:col-span-6 md:border-l md:border-t-0 md:p-10">
          <div>
            <p className="v-mono-xs text-mute">CONCEPT — GENERATIVE × FINISHING</p>
            <h3 className="v-h3 mt-3 text-white">FROM PROMPT TO PRODUCTION</h3>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <div className="border-t-2 border-neon pt-3">
                <p className="v-mono-xs text-neon">CAT — 1.07</p>
                <p className="mt-2 text-[0.92rem] leading-snug text-white/80">
                  Website hero scenes generated with AI tools, curated for lighting, and adapted for desktop, 1920×600 sliders, and mobile.
                </p>
              </div>
              <div className="border-t-2 border-neon pt-3">
                <p className="v-mono-xs text-neon">CAT — 1.08</p>
                <p className="mt-2 text-[0.92rem] leading-snug text-white/80">
                  AI-generated product films showing fabric softness and waterproof performance, always labelled transparently.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <div className="relative aspect-video w-full overflow-hidden border border-white/15 bg-charcoal">
              <InViewVideo
                src="/videos/work/ayka-ai-product-films/05.mp4"
                poster="/videos/work/ayka-ai-product-films/05-poster.jpg"
                label="AYKA cooling pillow AI-generated product clip"
              />
              <span className="v-mono-xs absolute bottom-3 right-3 z-10 bg-neon px-2.5 py-1 font-bold text-obsidian">
                AI-ASSISTED FILM
              </span>
            </div>
            <div className="mt-3 flex items-center justify-between">
              <span className="v-mono-xs text-mute">AYKA AI PRODUCT FILMS (05.MP4)</span>
              <Link href="/lab" className="v-mono-xs text-neon hover:underline">
                EXPLORE AI LAB →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 05. PROCESS / AI WORKFLOW (#050609) ──────────────────────────── */}
      <section className="relative flex min-h-[780px] flex-col justify-between overflow-hidden bg-obsidian px-4 py-14 sm:px-6 md:min-h-[860px] md:py-16">
        <Image
          src="/images/work/tv-series-key-art/trust-trap-wide.jpg"
          alt="The Trust Trap atmospheric wide key art backdrop"
          fill
          sizes="100vw"
          className="object-cover opacity-20 grayscale"
        />
        <div className="grain-layer absolute inset-0" aria-hidden />

        <div className="relative z-10 flex justify-center">
          <span className="v-mono-xs border border-neon bg-obsidian/80 px-4 py-1.5 text-neon">
            AI CREATIVE WORKFLOW · TRANSPARENT PROCESS
          </span>
        </div>

        <div className="relative z-10 my-12 text-center">
          <p
            aria-hidden
            className="mx-auto max-w-[1360px] font-sans text-[clamp(2.2rem,6.2vw,5.6rem)] font-black uppercase leading-[0.92] tracking-[-0.06em] text-white/15"
          >
            AI FOR EXPLORATION. CRAFT FOR PRECISION.
          </p>
          <p className="v-h4 mx-auto mt-4 max-w-3xl text-white md:mt-6">
            Generated imagery is curated, corrected in Photoshop, and finished with traditional typography.
          </p>
          <p className="v-mono-xs mt-4 text-neon">SOURCE — STUDIO WORKFLOW NOTES</p>
        </div>

        <div className="relative z-10 mx-auto grid w-full max-w-[1380px] gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {labProcess.map((step) => (
            <div key={step.step} className="border border-white/15 bg-obsidian/85 p-5 backdrop-blur-sm">
              <div className="h-[4px] w-full bg-[#292929]">
                <div className="module-bar h-full w-full bg-neon" />
              </div>
              <div className="mt-3 flex items-center justify-between">
                <span className="v-mono-xs text-neon">MODULE — {step.step}</span>
                <span className="size-1.5 bg-neon" />
              </div>
              <h3 className="mt-4 font-sans text-[1.15rem] font-bold uppercase tracking-[-0.03em] text-white">
                {step.title}
              </h3>
              <p className="mt-2 text-[0.88rem] leading-snug text-mute">{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── 06. FEATURED STUDY (Sticky on Desktop 1200px+, #81FF28) ──────── */}
      <section className="study-section relative grid bg-neon text-obsidian xl:sticky xl:top-0 xl:h-[100svh] xl:grid-cols-12 xl:overflow-hidden">
        {/* Left panel */}
        <div className="flex flex-col justify-between p-6 md:p-8 xl:col-span-5 xl:p-10">
          <div>
            <div className="flex items-center justify-between">
              <span className="v-mono-xs text-obsidian/80">STUDY — 01 / BRAND IDENTITY</span>
              <span className="v-mono-xs font-bold">2026</span>
            </div>
            <h2 className="v-section mt-3 text-obsidian">TIMBERCRAFT</h2>

            <div className="mt-6 border-l-[6px] border-obsidian pl-4">
              <p className="v-h4 leading-[1.02] text-obsidian">
                GEOMETRIC TC MONOGRAM, 11-PAGE GUIDELINES DECK &amp; SHOWROOM COLLATERAL.
              </p>
            </div>
          </div>

          <div className="mt-6">
            <div className="grid grid-cols-3 gap-3">
              {featuredArtifacts.map((art, i) => {
                const isSelected = activeArtifact === i;
                return (
                  <button
                    key={art.id}
                    type="button"
                    onClick={() => setActiveArtifact(i)}
                    className="group text-left"
                  >
                    <div
                      className={`relative aspect-[16/9] w-full overflow-hidden border bg-obsidian transition-all ${
                        isSelected ? "border-2 border-obsidian" : "border-obsidian/30"
                      }`}
                    >
                      <Image
                        src={art.src}
                        alt={art.title}
                        fill
                        sizes="150px"
                        className={`object-cover transition-all duration-300 ${
                          isSelected ? "grayscale-0" : "grayscale group-hover:grayscale-0"
                        }`}
                      />
                    </div>
                    <p className={`v-mono-xs mt-1.5 ${isSelected ? "font-bold text-obsidian underline" : "text-obsidian/75"}`}>
                      {art.label}
                    </p>
                  </button>
                );
              })}
            </div>

            <Link
              href="/work/timbercraft-brand-identity"
              className="v-nav mt-6 inline-flex items-center gap-2 border border-obsidian bg-obsidian px-5 py-3 text-neon transition-colors hover:bg-white hover:text-obsidian"
            >
              <RollingText label="VIEW FULL CASE STUDY >>" />
            </Link>
          </div>
        </div>

        {/* Center 100px tick ruler */}
        <div className="hidden justify-center xl:col-span-2 xl:flex">
          <TickRulerVertical className="h-full" colorClass="text-obsidian" dense />
        </div>

        {/* Right staggered natural 16:9 strips */}
        <div className="flex flex-col justify-center gap-3 overflow-hidden p-6 md:p-8 xl:col-span-5">
          {[
            featuredArtifacts[activeArtifact].preview,
            "/images/work/timbercraft-brand-identity/guide-02.jpg",
            "/images/work/timbercraft-brand-identity/guide-05.jpg",
          ].map((src, i) => (
            <div
              key={`${src}-${i}`}
              className={`relative aspect-[16/9] w-full overflow-hidden border border-obsidian/25 bg-obsidian ${
                i === 1 ? "study-strip-even" : "study-strip-odd"
              }`}
            >
              <Image
                src={src}
                alt={`Timbercraft brand guideline spread ${i + 1}`}
                fill
                loading="eager"
                sizes="(min-width: 1200px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </section>

      {/* ── 07. DISCIPLINES / WORK TYPES (#050609) ───────────────────────── */}
      <section className="relative z-10 bg-obsidian px-4 py-20 sm:px-6 md:py-32">
        <div className="mx-auto max-w-[1380px]">
          <div className="grid gap-8 border-b border-white/20 pb-14 md:grid-cols-12 md:items-end">
            <h2 className="v-section text-white md:col-span-8">
              FIVE COMMERCIAL DISCIPLINES. ONE CONSISTENT STANDARD.
            </h2>
            <p className="v-body text-mute md:col-span-4">
              Every project is built for real business clarity — from marketplace thumbnails to 76-foot exterior signage.
            </p>
          </div>

          <div className="divide-y divide-white/15">
            {disciplineRows.map((row, idx) => (
              <div key={row.num} className="discipline-row grid items-center gap-6 py-10 md:grid-cols-12 md:py-14">
                <div className="discipline-index flex items-center gap-4 md:col-span-3">
                  <span className="v-mono text-neon">// {row.num}</span>
                  <span className="v-mono-xs text-mute">{row.mod}</span>
                </div>
                <h3 className="v-h3 text-white md:col-span-5">{row.title}</h3>
                <div className="discipline-copy flex items-start gap-4 md:col-span-4">
                  {/* 5-tick progress indicator matching vertical.framer.media */}
                  <div className="mt-1 flex flex-col gap-1" aria-hidden>
                    {Array.from({ length: 5 }).map((_, tIdx) => (
                      <span
                        key={tIdx}
                        className={`h-[2px] w-4 transition-all ${
                          tIdx === idx ? "discipline-tick-active bg-line" : "bg-line/50"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-[0.95rem] leading-snug text-mute">{row.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 08. PRACTICE STATEMENT (#D9D9D9 Cool Gray, 200svh on 1200px+) ── */}
      <section className="practice-section relative z-10 grid bg-coolgray text-obsidian xl:min-h-[200svh] xl:grid-cols-12">
        {/* Left column: pinned top visual + scrolling message + bottom visual */}
        <div className="flex flex-col justify-between p-6 md:p-12 xl:col-span-5">
          <div className="xl:sticky xl:top-20">
            <div className="relative aspect-[16/9] w-full overflow-hidden border border-obsidian/15 bg-obsidian">
              <Image
                src="/images/work/tv-series-key-art/mockup-gallery.jpg"
                alt="TV Series key art gallery mockup"
                fill
                sizes="(min-width: 1200px) 40vw, 100vw"
                className="object-cover"
              />
            </div>

            <div className="practice-msg-1 mt-8">
              <p className="v-h3 text-obsidian">SYSTEMS SCALE. DETAILS BUILD TRUST.</p>
              <p className="v-mono-xs mt-2 text-obsidian/70">SIGNALS — COMMERCIAL VISUAL COMMUNICATION</p>
            </div>
          </div>

          <div className="mt-14 xl:mt-32">
            <div className="relative aspect-[1601/950] w-full overflow-hidden border border-obsidian/20 bg-obsidian">
              <Image
                src="/images/work/riyanshi-identity/cover.jpg"
                alt="Riyanshi Electricals stationery mockup"
                fill
                sizes="(min-width: 1200px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
            <p className="v-h4 mt-6 text-obsidian">SIGNALS FORM. SURFACES BUILD TRUST.</p>
          </div>
        </div>

        <div className="hidden justify-center xl:col-span-2 xl:flex">
          <TickRulerVertical className="h-full" colorClass="text-obsidian/55" />
        </div>

        {/* Right scrolling column */}
        <div className="flex flex-col justify-between border-t border-obsidian/15 p-6 md:p-12 xl:col-span-5 xl:border-t-0">
          <div>
            <div className="flex items-center gap-3">
              {/* 43x43 Flashing Dot SVG matching vertical.framer.media */}
              <svg viewBox="0 0 43 43" className="pulse-dot size-9 shrink-0" aria-hidden>
                <circle cx="21.5" cy="21.5" r="20" fill="none" stroke="#050609" strokeWidth="1.5" strokeOpacity="0.3" />
                <circle cx="21.5" cy="21.5" r="7" fill="#f94137" />
              </svg>
              <span className="v-mono-xs text-obsidian/75">LIVE PRACTICE / MUMBAI, INDIA</span>
            </div>

            <h2 className="v-statement mt-8 text-obsidian">COMMERCIAL CLARITY</h2>
            <div className="my-5 h-[2px] w-20 bg-obsidian" />
            <p className="v-body text-obsidian/80">
              {aboutCopy.pillars[0].text} {aboutCopy.pillars[2].text}
            </p>

            <ul className="mt-10 space-y-1 border-l-4 border-obsidian pl-4">
              {["CLARITY", "PRECISION", "COMPOSITION", "TRANSPARENCY"].map((kw) => (
                <li key={kw} className="v-h4 text-obsidian">
                  {kw}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-14">
            <div className="relative aspect-[4/3] w-full max-w-sm overflow-hidden border border-obsidian/20 bg-obsidian">
              <Image
                src="/images/work/genius-of-birds-cover/mockup-studio-book.jpg"
                alt="The Genius of Birds studio hardcover mockup"
                fill
                sizes="380px"
                className="object-cover"
              />
            </div>
            <p className="v-h4 mt-8 text-obsidian">OBSERVATION OVER DECORATION. CRAFT OVER NOISE.</p>
          </div>
        </div>
      </section>

      {/* ── 09. TOOLKIT & ROTATING SEAL (#F2F2F2 Off-White) ──────────────── */}
      <section className="relative z-10 bg-offwhite px-4 py-20 text-obsidian sm:px-6 md:py-28">
        <div className="mx-auto max-w-[1380px]">
          <div className="grid items-center gap-10 md:grid-cols-12">
            <div className="md:col-span-4">
              <p className="v-mono-xs text-dim">01 / TRADITIONAL FOUNDATION</p>
              <p className="v-body mt-3 text-obsidian/85">
                Retouching, vector construction, colour grading, print pre-press, and multi-SKU marketplace systems built in Adobe Creative Cloud &amp; CorelDRAW.
              </p>
            </div>

            <div className="flex justify-center md:col-span-4">
              <RotatingSeal />
            </div>

            <div className="md:col-span-4 md:text-right">
              <p className="v-mono-xs text-dim">02 / AI CREATIVE WORKFLOW</p>
              <p className="v-body mt-3 text-obsidian/85">
                Prompt ideation, generative hero scenes, and short product motion clips using ChatGPT, Firefly, Gemini, Nano Banana, and Veo — curated and finished by hand.
              </p>
            </div>
          </div>

          {/* 8px signature rule + initials matching vertical.framer.media */}
          <div className="mt-16 flex items-center gap-6">
            <div className="signature-rule h-2 flex-1 bg-obsidian" />
            <span className="v-mono font-bold text-obsidian">— A S</span>
          </div>

          {/* 3 horizontal dark feature cards matching Creative Philosophy bottom strip */}
          <div className="mt-10 grid gap-5 bg-obsidian p-6 md:grid-cols-3 md:p-8">
            {skillGroups.map((group) => (
              <div key={group.id} className="border border-white/10 bg-obsidian p-5">
                <p className="v-mono text-white">{group.title}</p>
                <div className="my-4 h-[4px] w-full bg-[#292929]">
                  <div className="h-full w-10 bg-neon" />
                </div>
                <p className="text-[0.88rem] leading-snug text-coolgray">{group.caption}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item.name}
                      className="border border-white/15 bg-charcoal px-2 py-0.5 font-mono text-[0.72rem] text-coolgray"
                    >
                      {item.name}
                      {item.level ? ` (${item.level})` : ""}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 10. EDITORIAL PULL-QUOTE SHOWCASE (#81FF28 Neon Green) ───────── */}
      <section className="showcase-section relative z-10 grid items-center gap-8 bg-neon px-4 py-16 text-obsidian sm:px-6 md:grid-cols-12 md:py-20">
        <div className="showcase-tilt md:col-span-6">
          <p className="v-statement leading-[1.02] text-obsidian">
            &ldquo;GOOD COMMERCIAL DESIGN IS CLEAR BEFORE IT IS CLEVER. EVERY VISUAL SHOULD MAKE A PRODUCT EASIER TO UNDERSTAND — AND EASIER TO WANT.&rdquo;
          </p>
          <p className="v-mono mt-6 font-bold text-obsidian">— ARMAN SHAIKH</p>
        </div>
        <div className="md:col-span-6">
          <Link href="/work/ergonomic-cushion-listings" className="group block">
            <div className="relative aspect-[4/3] w-full overflow-hidden border-2 border-obsidian bg-obsidian">
              <Image
                src="/images/work/ergonomic-cushion-listings/cover.jpg"
                alt="Ergonomic and automotive cushion marketplace listing showcase"
                fill
                sizes="(min-width: 768px) 48vw, 100vw"
                className="object-cover transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-[1.03]"
              />
            </div>
          </Link>
        </div>
      </section>

      {/* ── 11. PRINT & PACKAGING FEATURE (#FFFFFF Pure White) ───────────── */}
      <section className="relative z-10 bg-white text-obsidian">
        {/* Top 50/50 band */}
        <div className="grid border-b border-obsidian/15 md:grid-cols-2">
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-obsidian md:aspect-auto md:min-h-[600px]">
            <Image
              src="/images/work/ayka-print-catalogues/cover.jpg"
              alt="AYKA 4-fold brochure and print collateral flatlay"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col justify-between p-6 md:p-14">
            <div>
              <p className="v-mono-xs text-dim">PRINT &amp; CATALOGUES · CLIENT WORK</p>
              <h2 className="v-section mt-3 text-obsidian">AYKA PRINT SYSTEM</h2>
              <div className="my-6 h-px w-full bg-obsidian/20" />
              <p className="v-body max-w-lg text-obsidian/80">
                4-fold sleep collection brochure, brand colour specifications, 7 product catalogues, hang tags, and unboxing inserts designed for retail and B2B distribution.
              </p>
            </div>

            <div className="mt-12 flex flex-wrap items-end justify-between gap-6 border-t border-obsidian/15 pt-6">
              <div className="v-mono-xs space-y-1 text-obsidian/75">
                <p>CLIENT: AYKA HOME &amp; SLEEP</p>
                <p>DELIVERABLES: BROCHURE, 7 CATALOGUES, HANG TAGS</p>
                <p>YEAR: 2025 · MUMBAI, INDIA</p>
              </div>
              <Link
                href="/work/ayka-print-catalogues"
                className="v-nav inline-flex items-center gap-2 border border-obsidian bg-obsidian px-5 py-3 text-neon transition-colors hover:bg-neon hover:text-obsidian"
              >
                <RollingText label="VIEW PROJECT" />
                <span aria-hidden>▶▶▶</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom split sheet with scanline texture & AS26 watermark */}
        <div className="grid min-h-[660px] md:grid-cols-12">
          <div className="hidden md:col-span-1 md:block">
            <TickRulerVertical className="h-full" colorClass="text-obsidian/50" />
          </div>
          <div className="relative flex items-center justify-center bg-offwhite p-8 md:col-span-5">
            <div className="relative aspect-[4/3] w-full max-w-md overflow-hidden border border-obsidian/20 bg-obsidian">
              <Image
                src="/images/work/product-packaging-concepts/cover.jpg"
                alt="Packaging concepts for tea, supplements, botanicals, and confectionery"
                fill
                sizes="(min-width: 768px) 38vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="relative flex flex-col justify-between overflow-hidden p-6 md:col-span-6 md:p-12">
            <div className="scanlines absolute inset-x-0 bottom-0 h-1/2 opacity-40" aria-hidden />
            <div className="relative z-10">
              <p className="v-mono-xs text-dim">CONCEPT / PACKAGING &amp; COMMERCIAL PRINT</p>
              <h3 className="v-h3 mt-2 text-obsidian">CONTEMPORARY COMMERCIAL DESIGN</h3>
            </div>

            <p
              aria-hidden
              className="pointer-events-none select-none font-sans text-[9rem] font-black leading-none tracking-[-0.08em] text-obsidian/5 md:text-[13rem]"
            >
              AS26
            </p>

            <div className="relative z-10">
              <ul className="space-y-1.5 border-y border-obsidian/15 py-5">
                {["VISUAL IDENTITY", "E-COMMERCE LISTINGS", "PRINT & CATALOGUES", "AI-ASSISTED VISUALS"].map((cap) => (
                  <li key={cap} className="v-mono text-obsidian">
                    + {cap}
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex justify-between">
                <span className="v-mono-xs text-dim">MUMBAI · INDIA</span>
                <span className="v-mono-xs text-dim">IDX — {projects.length} PROJECTS</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 12. ABOUT STICKY CURTAIN (Desktop 1200px+, #050609) ──────────── */}
      <section id="about-me" className="relative z-10 bg-obsidian px-4 py-20 text-white sm:px-6 xl:sticky xl:top-0 xl:min-h-[100svh] xl:py-24">
        <div className="grain-layer absolute inset-0 opacity-50" aria-hidden />
        <div className="relative z-10 mx-auto grid max-w-[1380px] gap-12 md:grid-cols-12">
          {/* Col 1 */}
          <div className="flex flex-col justify-between md:col-span-4">
            <div>
              <p className="v-mono-xs text-neon">ABOUT ME</p>
              <h2 className="v-section mt-3 text-white">
                I&rsquo;M
                <br />
                ARMAN SHAIKH
              </h2>
              <div className="my-6 h-px w-full bg-white/20" />
              <p className="v-body text-mute">
                Developing commercial visuals across digital marketplaces, brand identities, print collateral, and AI-assisted motion.
              </p>
            </div>

            <div className="mt-10 border-l-[4px] border-neon pl-4">
              <p className="font-sans text-[1.4rem] font-black lowercase tracking-[-0.06em] text-white">{site.wordmark}</p>
              <p className="v-mono-xs mt-1 text-mute">GRAPHIC DESIGNER · KAMAL PRODUCT CO</p>
              <p className="v-mono-xs text-neon">AUGUST 2024 – PRESENT · MUMBAI</p>
            </div>
          </div>

          {/* Col 2 */}
          <div className="md:col-span-5">
            <div className="relative aspect-square w-full max-w-sm overflow-hidden border border-white/15 bg-charcoal">
              <Image
                src={portrait.src ?? "/images/about/portrait.jpg"}
                alt={portrait.alt}
                fill
                sizes="384px"
                className="object-cover"
              />
            </div>
            <p className="v-body mt-6 text-white/85">{aboutCopy.intro[0]}</p>
            <p className="mt-3 text-[0.95rem] leading-relaxed text-mute">{aboutCopy.intro[1]}</p>
          </div>

          {/* Col 3 */}
          <div className="flex flex-col justify-between md:col-span-3 md:items-end md:text-right">
            <div>
              <p className="v-mono-xs mb-4 text-mute">SOCIALS &amp; CV</p>
              <SocialIcons variant="dark" />
              <p className="v-mono-xs mt-6 text-white/80">{site.availability}</p>
              <p className="v-mono-xs mt-1 text-neon">{site.experience} experience</p>
            </div>

            <div className="mt-10 flex w-full flex-col gap-3 md:items-end">
              <Link
                href="/work"
                className="v-nav inline-flex w-full items-center justify-center bg-neon px-6 py-4 text-obsidian transition-colors hover:bg-white md:w-auto"
              >
                <RollingText label="VIEW THE WORK >>" />
              </Link>
              <Link
                href="/about"
                className="v-mono-xs inline-flex items-center justify-center border border-white/25 px-4 py-2.5 text-white hover:border-neon hover:text-neon"
              >
                FULL ABOUT &amp; EXPERIENCE →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
