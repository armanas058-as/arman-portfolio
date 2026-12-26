"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Exact Vertical opposing two-column dark curtain reveal + image scale settle (1.12 -> 1).
 * Left 50% curtain scales from bottom; right 50% curtain scales from top.
 */
export function SplitCurtainReveal({
  children,
  className = "",
  curtainColor = "#050609",
  scrub = false,
}: {
  children: ReactNode;
  className?: string;
  curtainColor?: string;
  scrub?: boolean;
}) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        {
          normal: "(prefers-reduced-motion: no-preference)",
          reduced: "(prefers-reduced-motion: reduce)",
        },
        (ctx) => {
          const { reduced } = ctx.conditions!;
          if (reduced) {
            gsap.set(".curtain-l, .curtain-r", { scaleY: 0 });
            gsap.set(".curtain-media", { scale: 1 });
            return;
          }

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: rootRef.current,
              start: scrub ? "top 92%" : "top 95%",
              end: scrub ? "top 30%" : undefined,
              scrub: scrub ? 0.8 : false,
              toggleActions: scrub ? undefined : "play none none none",
            },
          });

          tl.fromTo(
            ".curtain-l",
            { scaleY: 1 },
            { scaleY: 0, duration: 0.65, ease: "power3.out", transformOrigin: "center bottom" },
            0,
          )
            .fromTo(
              ".curtain-r",
              { scaleY: 1 },
              { scaleY: 0, duration: 0.65, ease: "power3.out", transformOrigin: "center top" },
              0,
            )
            .fromTo(
              ".curtain-media",
              { scale: 1.1 },
              { scale: 1, duration: 0.85, ease: "power3.out" },
              0,
            );
        },
      );
      return () => mm.revert();
    },
    { scope: rootRef },
  );

  return (
    <div ref={rootRef} className={`relative overflow-hidden ${className}`}>
      <div className="curtain-media h-full w-full">{children}</div>
      <div
        aria-hidden
        className="curtain-l pointer-events-none absolute inset-y-0 left-0 z-10 w-1/2"
        style={{ backgroundColor: curtainColor }}
      />
      <div
        aria-hidden
        className="curtain-r pointer-events-none absolute inset-y-0 right-0 z-10 w-[calc(50%+1px)]"
        style={{ backgroundColor: curtainColor }}
      />
    </div>
  );
}
