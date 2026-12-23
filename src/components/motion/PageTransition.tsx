"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";

const SLICES = 8;

/**
 * Horizontal venetian-blind strip reveal matching vertical.framer.media's route transitions.
 * Plays smoothly on route change without blocking initial mount.
 */
export function PageTransition() {
  const pathname = usePathname();
  const prevPath = useRef(pathname);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prevPath.current === pathname) return;
    prevPath.current = pathname;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const overlay = overlayRef.current;
    if (!overlay) return;

    const slices = overlay.querySelectorAll<HTMLDivElement>(".vt-slice");
    const ctx = gsap.context(() => {
      gsap.set(overlay, { display: "block" });
      gsap.fromTo(
        slices,
        { scaleY: 1, transformOrigin: "center top" },
        {
          scaleY: 0,
          duration: 0.45,
          stagger: 0.035,
          ease: "power3.inOut",
          onComplete: () => {
            gsap.set(overlay, { display: "none" });
          },
        },
      );
    }, overlayRef);

    return () => ctx.revert();
  }, [pathname]);

  return (
    <div
      ref={overlayRef}
      aria-hidden
      style={{ display: "none" }}
      className="pointer-events-none fixed inset-0 z-[70] grid"
    >
      <div className="grid h-full w-full grid-rows-8">
        {Array.from({ length: SLICES }).map((_, i) => (
          <div key={i} className="vt-slice h-full w-full border-b border-neon/40 bg-obsidian" />
        ))}
      </div>
    </div>
  );
}
