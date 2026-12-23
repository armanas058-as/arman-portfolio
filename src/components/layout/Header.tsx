"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { navigation, site } from "@/config/site";
import { RollingText } from "@/components/ui/RollingText";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const lightTop = (pathname === "/work" || pathname === "/lab") && !open;

  useEffect(() => {
    if (!open || !drawerRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        drawerRef.current,
        { opacity: 0, filter: "blur(14px)" },
        { opacity: 1, filter: "blur(0px)", duration: 0.25, ease: "power2.out" },
      );
      gsap.fromTo(
        ".mob-link",
        { x: 24, opacity: 0 },
        { x: 0, opacity: 1, stagger: 0.04, duration: 0.32, ease: "power3.out", delay: 0.05 },
      );
    }, drawerRef);

    return () => ctx.revert();
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 h-[60px] px-4 sm:px-6 md:mix-blend-difference">
        <div className="flex h-full items-center justify-between">
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className={`font-sans text-[1.45rem] font-black lowercase tracking-[-0.07em] ${
              lightTop ? "text-obsidian md:text-white" : "text-white"
            }`}
          >
            {site.wordmark}
          </Link>

          {/* Desktop & Tablet nav */}
          <nav aria-label="Primary" className="hidden items-center gap-3 md:flex">
            {navigation.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`v-nav px-1.5 py-1 transition-opacity ${
                    active ? "underline underline-offset-4 text-white" : "text-white hover:opacity-80"
                  }`}
                >
                  <RollingText label={item.label} />
                </Link>
              );
            })}
          </nav>

          {/* Mobile circle trigger -> morphs to two stacked dots when open */}
          <button
            type="button"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className={`relative flex size-7 items-center justify-center rounded-full transition-all duration-200 md:hidden ${
              open
                ? "bg-transparent"
                : lightTop
                  ? "border border-obsidian/30 bg-white shadow-xs"
                  : "bg-white"
            }`}
          >
            {open ? (
              <span className="flex flex-col gap-1.5">
                <span className="size-1.5 rounded-full bg-white" />
                <span className="size-1.5 rounded-full bg-white" />
              </span>
            ) : (
              <span className="sr-only">Menu</span>
            )}
          </button>
        </div>
      </header>

      {/* Mobile full-screen blurred overlay menu */}
      {open && (
        <div
          ref={drawerRef}
          className="fixed inset-0 z-40 flex flex-col justify-between bg-obsidian/92 px-6 pb-10 pt-24 text-right backdrop-blur-xl md:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col items-end gap-4">
            {[{ label: "HOME", href: "/" }, ...navigation].map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`mob-link v-section ${active ? "text-neon" : "text-white"}`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="border-t border-white/25 pt-6">
            <div className="flex flex-col items-end gap-2.5">
              <a
                href={site.contact.behance}
                target="_blank"
                rel="noopener noreferrer"
                className="mob-link v-mono-xs text-white/80 hover:text-neon"
              >
                BEHANCE
              </a>
              <a
                href={site.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="mob-link v-mono-xs text-white/80 hover:text-neon"
              >
                LINKEDIN
              </a>
              <a href={site.contact.cv} download className="mob-link v-mono-xs text-neon">
                DOWNLOAD CV
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
