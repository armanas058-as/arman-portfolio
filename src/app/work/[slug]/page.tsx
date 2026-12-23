import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAdjacent, getProject, projectIndex, projects } from "@/data/projects";
import type { GalleryGroup } from "@/data/types";
import { MediaFrame } from "@/components/media/MediaFrame";
import { TickRulerHorizontal } from "@/components/ui/TickRuler";
import { RollingText } from "@/components/ui/RollingText";
import { ScrollLitStatement } from "@/components/motion/RevealText";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.title} — ${project.category}`,
    description: project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
      images: project.cover.src && project.cover.kind !== "video" ? [project.cover.src] : undefined,
    },
  };
}

const gridCols: Record<NonNullable<GalleryGroup["columns"]>, string> = {
  1: "grid-cols-1",
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-2 md:grid-cols-3",
  4: "grid-cols-2 md:grid-cols-4",
};

const gridSizes: Record<NonNullable<GalleryGroup["columns"]>, string> = {
  1: "100vw",
  2: "(min-width: 640px) 50vw, 100vw",
  3: "(min-width: 768px) 33vw, 100vw",
  4: "(min-width: 768px) 25vw, 50vw",
};

export default async function CaseStudyPage({ params }: Params) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const { prev, next } = getAdjacent(slug);
  const more = [next, prev].filter((p, idx, arr) => p.slug !== project.slug && arr.findIndex((x) => x.slug === p.slug) === idx);
  const num = projectIndex(slug);
  const heroMedia = project.hero ?? project.cover;
  const words = project.title.split(" ");
  const titleHead = words.slice(0, Math.max(1, words.length - 1)).join(" ");
  const titleAccent = words.length > 1 ? words[words.length - 1] : "";
  const frameCount = project.gallery.reduce((sum, g) => sum + g.items.length, 0);
  let counter = 0;

  return (
    <article className="bg-obsidian text-white">
      {/* ── 01. HERO (100svh) ───────────────────────────────────────────── */}
      <header className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden px-4 pb-8 pt-20 sm:px-6 md:pb-12 md:pt-24">
        <div className="absolute inset-0">
          <MediaFrame media={heroMedia} sizes="100vw" priority fill />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/60 to-obsidian/70" />
        </div>

        {/* Top meta + floating status card */}
        <div className="relative z-10 flex flex-wrap items-start justify-between gap-6">
          <div>
            <p className="v-mono text-neon">INDX — {num}</p>
            <p className="v-mono-xs mt-1 text-white/80">{project.category}</p>
          </div>

          <div className="group border border-white/25 bg-obsidian/80 p-4 backdrop-blur-md transition-colors duration-300 hover:border-neon hover:bg-neon hover:text-obsidian">
            <p className="v-mono-xs text-neon group-hover:text-obsidian">{project.aiAssisted ? "AI-ASSISTED WORK" : "COMMERCIAL DESIGN"}</p>
            <Link href="/work" className="v-mono-xs mt-2 inline-block text-white group-hover:text-obsidian">
              ← ALL {projects.length} PROJECTS
            </Link>
          </div>
        </div>

        {/* Giant stacked white + neon title */}
        <div className="relative z-10 my-auto py-8">
          <h1 className="v-display max-w-5xl leading-[0.94]">
            <span className="block text-white">{titleHead}</span>
            {titleAccent && <span className="block text-neon">{titleAccent}</span>}
          </h1>
        </div>

        {/* Bottom overview + client / faded watermark */}
        <div className="relative z-10 grid items-end gap-8 border-t border-white/20 pt-6 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="v-mono-xs text-neon">OVERVIEW</p>
            <p className="mt-2 max-w-2xl text-[1rem] font-medium leading-relaxed text-white/90">{project.overview}</p>
          </div>
          <div className="relative flex items-end justify-between md:col-span-5 md:justify-end md:text-right">
            <div>
              <p className="v-mono-xs text-mute">CLIENT / FORMAT</p>
              <p className="mt-1 font-sans text-lg font-bold text-white">{project.client ?? "Self-initiated"}</p>
              <p className="v-mono-xs mt-1 text-neon">{frameCount} VISUAL FRAMES</p>
            </div>
            <span aria-hidden className="ml-6 select-none font-sans text-[4.5rem] font-black leading-none tracking-[-0.06em] text-white/15">
              {project.year ?? num}
            </span>
          </div>
        </div>
      </header>

      {/* ── 02. OBJECTIVE & DESIGN APPROACH (#050609) ──────────────────── */}
      <section className="relative bg-obsidian px-4 py-20 sm:px-6 md:py-28">
        <div className="grain-layer absolute inset-0 opacity-50" aria-hidden />
        <div className="relative z-10 mx-auto max-w-[1260px]">
          <p className="v-mono-xs text-neon">(OBJECTIVE)</p>
          <ScrollLitStatement text={project.objective} startOpacity={0.1} className="v-statement mt-5 text-white" />

          <div className="my-14">
            <TickRulerHorizontal colorClass="text-white/35" heightClass="h-10" />
          </div>

          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-4">
              <p className="v-mono-xs text-neon">(DESIGN APPROACH)</p>
              <h2 className="v-h4 mt-3 text-white">PROCESS &amp; EXECUTION</h2>
            </div>
            <ol className="divide-y divide-white/15 border-y border-white/15 md:col-span-8">
              {project.approach.map((step, i) => (
                <li key={i} className="grid grid-cols-[3.5rem_1fr] gap-4 py-6">
                  <span className="v-mono text-neon">{String(i + 1).padStart(2, "0")}</span>
                  <p className="text-[1rem] leading-relaxed text-white/85">{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ── 03. CONTRIBUTION & DELIVERABLES (#D9D9D9 Cool Gray) ────────── */}
      <section className="bg-coolgray px-4 py-20 text-obsidian sm:px-6 md:py-28">
        <div className="mx-auto max-w-[1260px]">
          <p aria-hidden className="select-none font-sans text-[clamp(2.5rem,7vw,6.2rem)] font-black uppercase leading-[0.9] tracking-[-0.06em] text-obsidian/15">
            DELIVERABLES &amp; CRAFT
          </p>

          <div className="mt-8 grid items-start gap-8 md:grid-cols-12">
            <div className="border-2 border-obsidian bg-offwhite p-6 md:col-span-6 md:p-8">
              <p className="v-mono-xs text-dim">(MY CONTRIBUTION)</p>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {project.contribution.map((item) => (
                  <li key={item} className="border-l-[3px] border-obsidian pl-3 font-sans text-[1.05rem] font-bold tracking-[-0.02em]">
                    {item}
                  </li>
                ))}
              </ul>

              {project.tools.length > 0 && (
                <div className="mt-8 border-t border-obsidian/20 pt-5">
                  <p className="v-mono-xs text-dim">TOOLS USED</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.tools.map((t) => (
                      <span key={t} className="border border-obsidian bg-white px-2.5 py-1 font-mono text-[0.75rem] font-semibold">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="md:col-span-6">
              <div className="relative w-full overflow-hidden border border-obsidian/20 bg-obsidian">
                <MediaFrame media={project.cover} sizes="(min-width: 768px) 46vw, 100vw" />
              </div>
            </div>
          </div>

          <div className="mt-14">
            <TickRulerHorizontal colorClass="text-obsidian/55" heightClass="h-10" />
          </div>
        </div>
      </section>

      {/* ── 04. FINAL VISUAL OUTPUTS (#050609) ─────────────────────────── */}
      <section aria-labelledby="outputs-heading" className="bg-obsidian px-4 py-20 sm:px-6 md:py-28">
        <div className="mx-auto max-w-[1380px]">
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-white/20 pb-5">
            <h2 id="outputs-heading" className="v-h3 text-white">
              FINAL VISUAL OUTPUTS
            </h2>
            <span className="v-mono text-neon">{String(frameCount).padStart(2, "0")} FRAMES</span>
          </div>

          <div className="mt-14 space-y-20">
            {project.gallery.map((group, gi) => {
              const cols = group.columns ?? 2;
              return (
                <div key={gi}>
                  {group.title && <h3 className="v-h4 mb-6 text-neon">{group.title}</h3>}
                  <div className={`grid items-start gap-4 md:gap-6 ${gridCols[cols]}`}>
                    {group.items.map((media) => {
                      counter += 1;
                      const n = counter;
                      return (
                        <figure key={media.src ?? n} className="group">
                          <div className="border border-white/15 bg-charcoal">
                            <MediaFrame media={media} sizes={gridSizes[cols]} variant={n} />
                          </div>
                          <figcaption className="v-mono-xs mt-2.5 flex justify-between gap-3 text-mute">
                            <span className="truncate">{media.alt}</span>
                            <span className="text-neon">{String(n).padStart(2, "0")}</span>
                          </figcaption>
                        </figure>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 05. MORE PROJECTS ──────────────────────────────────────────── */}
      <section className="border-t border-white/20 bg-offwhite text-obsidian">
        <div className="border-b border-obsidian/20 px-4 py-5 sm:px-6">
          <p className="v-mono-xs text-dim">MORE PROJECTS</p>
        </div>
        <div className="divide-y divide-obsidian/20">
          {more.map((p) => (
            <Link
              key={p.slug}
              href={`/work/${p.slug}`}
              className="group grid items-center gap-6 px-4 py-8 transition-colors hover:bg-neon sm:px-6 md:grid-cols-12 md:py-10"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden border border-obsidian/20 bg-obsidian p-3 transition-colors duration-300 group-hover:bg-neon md:col-span-3">
                <MediaFrame media={p.cover} sizes="(min-width: 768px) 25vw, 100vw" fill />
              </div>
              <div className="md:col-span-7">
                <span className="v-mono-xs text-obsidian/70">{p.category}</span>
                <h3 className="v-h3 mt-2 text-obsidian">{p.title}</h3>
                <p className="mt-2 text-[0.95rem] font-medium text-obsidian/75">{p.summary}</p>
              </div>
              <div className="md:col-span-2 md:text-right">
                <span className="v-nav inline-block bg-obsidian px-4 py-2 text-neon">
                  <RollingText label="VIEW >>" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}
