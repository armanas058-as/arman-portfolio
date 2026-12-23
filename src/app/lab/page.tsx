import type { Metadata } from "next";
import Link from "next/link";
import { labProcess, labShowcases } from "@/data/lab";
import { MediaFrame } from "@/components/media/MediaFrame";
import { RollingText } from "@/components/ui/RollingText";

export const metadata: Metadata = {
  title: "AI Lab",
  description:
    "AI Creative Lab by Arman Shaikh — AI-assisted website banners and product films combined with traditional Photoshop craft.",
};

export default function LabPage() {
  return (
    <div className="bg-offwhite pt-[60px] text-obsidian">
      {/* Editorial header styled after vertical.framer.media/thoughts */}
      <header className="px-4 pb-10 pt-10 sm:px-6">
        <h1 className="font-sans text-[17vw] font-black uppercase leading-[0.86] tracking-[-0.07em] text-obsidian">
          AI LAB
        </h1>
        <div className="mt-6 flex items-center justify-between border-t-4 border-obsidian pt-4">
          <div className="flex items-center gap-3">
            <span className="grid size-4 grid-cols-2 gap-0.5" aria-hidden>
              <span className="bg-obsidian" />
              <span className="bg-neon" />
              <span className="bg-neon" />
              <span className="bg-obsidian" />
            </span>
            <span className="v-mono-xs font-bold">GENERATIVE × TRADITIONAL WORKFLOW</span>
          </div>
          <span className="v-mono-xs text-dim">5 SHOWCASES · 4 PROCESS STEPS</span>
        </div>
      </header>

      {/* Dark statement band */}
      <div className="bg-obsidian px-4 py-10 text-white sm:px-6 md:py-14">
        <p className="v-statement max-w-5xl text-white">
          THE ARCHIVE OF AI-ASSISTED VISUALS AND PRODUCT MOTION — REFINED BY HAND AND LABELLED HONESTLY.
        </p>
      </div>

      {/* Showcases list */}
      <section className="mx-auto max-w-[1280px] space-y-10 px-4 py-16 sm:px-6">
        {labShowcases.map((item, i) => (
          <article key={item.id} className="grid border border-obsidian/20 bg-white md:grid-cols-12">
            <div className="flex flex-col justify-between p-6 md:col-span-6 md:p-10">
              <div>
                <div className="flex items-center justify-between">
                  <span className="v-mono-xs text-dim">
                    LAB — 0{i + 1} · {item.media.kind === "video" ? "AI VIDEO" : "AI IMAGE"}
                  </span>
                  <span className="v-mono-xs bg-neon px-2 py-0.5 font-bold text-obsidian">AI-ASSISTED</span>
                </div>
                <h2 className="v-h3 mt-4 text-obsidian">{item.title}</h2>
                <div className="my-5 h-[5px] w-24 bg-obsidian" />
                <p className="v-body text-obsidian/80">{item.description}</p>
              </div>

              <div className="mt-8">
                <div className="mb-5 flex flex-wrap gap-2">
                  {item.tools.map((t) => (
                    <span key={t} className="border border-obsidian/25 bg-offwhite px-2.5 py-1 font-mono text-[0.75rem]">
                      {t}
                    </span>
                  ))}
                </div>
                {item.source && (
                  <Link
                    href={`/work/${item.source.slug}`}
                    className="v-nav inline-flex items-center gap-2 bg-obsidian px-4 py-2.5 text-neon hover:bg-neon hover:text-obsidian"
                  >
                    <RollingText label={`OPEN: ${item.source.label.toUpperCase()} >>`} />
                  </Link>
                )}
              </div>
            </div>

            <div className="relative min-h-[300px] border-t border-obsidian/15 bg-obsidian md:col-span-6 md:border-l md:border-t-0">
              <MediaFrame media={item.media} sizes="(min-width: 768px) 48vw, 100vw" fill />
            </div>
          </article>
        ))}
      </section>

      {/* Process breakdown */}
      <section className="bg-obsidian px-4 py-20 text-white sm:px-6">
        <div className="mx-auto max-w-[1280px]">
          <p className="v-mono-xs text-neon">WORKFLOW METHOD</p>
          <h2 className="v-section mt-3 text-white">HOW AI FITS INTO PRODUCTION</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {labProcess.map((s) => (
              <div key={s.step} className="border border-white/15 bg-charcoal p-6">
                <span className="v-mono text-neon">{s.step}</span>
                <h3 className="mt-3 font-sans text-xl font-bold uppercase tracking-[-0.03em] text-white">{s.title}</h3>
                <p className="mt-2 text-[0.92rem] leading-relaxed text-mute">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
