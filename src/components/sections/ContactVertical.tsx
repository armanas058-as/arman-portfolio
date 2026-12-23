"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import { site } from "@/config/site";
import { portrait } from "@/data/about";
import { SocialIcons } from "@/components/ui/SocialIcons";

export function ContactVertical() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sentNote, setSentNote] = useState("");

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name || "Visitor"}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${site.contact.email}?subject=${subject}&body=${body}`;
    setSentNote("Opening your email app with a prefilled draft to armanas058@gmail.com.");
  }

  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-obsidian px-4 pb-20 pt-28 text-white sm:px-6 md:pt-36">
      {/* Atmospheric darkened portrait background */}
      <div className="pointer-events-none absolute inset-0 opacity-20">
        <Image
          src={portrait.src ?? "/images/about/portrait.jpg"}
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-top grayscale contrast-125"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/80 to-obsidian" />
      </div>
      <div className="grain-layer absolute inset-0" aria-hidden />

      <div className="relative z-10 mx-auto grid max-w-[1380px] gap-12 md:grid-cols-12">
        {/* Left invite column */}
        <div className="flex flex-col justify-between md:col-span-6">
          <div>
            <h1 className="v-section text-neon">CONTACT ME</h1>
            <p className="v-h3 mt-6 text-white/85">
              IF SOMETHING HERE SPARKED A PROJECT, RAISED A QUESTION, OR NEEDS COMMERCIAL VISUALS.
            </p>
          </div>

          <div className="mt-12 border-t border-white/25 pt-8">
            <p className="v-mono-xs mb-4 text-mute">SOCIALS &amp; DIRECT LINKS</p>
            <SocialIcons variant="dark" />
            <div className="v-mono-xs mt-6 space-y-1 text-white/80">
              <p>EMAIL: {site.contact.email}</p>
              <p>PHONE: {site.contact.phone}</p>
              <p>LOCATION: {site.location}</p>
            </div>
          </div>
        </div>

        {/* Right frosted container with minimal bottom-border form */}
        <div className="border border-white/20 bg-obsidian/70 p-6 backdrop-blur-xl md:col-span-6 md:p-10">
          <p className="v-h4">
            <span className="text-white">ARMAN SHAIKH / </span>
            <span className="text-neon">BEYOND THE FRAME</span>
          </p>
          <p className="v-mono-xs mt-2 text-mute">
            {site.role} · {site.availability}
          </p>
          <p className="mt-4 text-[0.95rem] leading-relaxed text-white/75">
            Share a brief about your brand, marketplace listings, print collateral, or AI-assisted campaign.
          </p>

          <form onSubmit={onSubmit} className="mt-8 space-y-6">
            <div>
              <label htmlFor="c-name" className="v-mono-xs block text-mute">
                YOUR NAME
              </label>
              <input
                id="c-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="mt-2 w-full border-b border-white/30 bg-transparent py-2.5 text-[1rem] text-white placeholder:text-white/30 focus:border-neon focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="c-email" className="v-mono-xs block text-mute">
                YOUR EMAIL
              </label>
              <input
                id="c-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="mt-2 w-full border-b border-white/30 bg-transparent py-2.5 text-[1rem] text-white placeholder:text-white/30 focus:border-neon focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="c-msg" className="v-mono-xs block text-mute">
                MESSAGE
              </label>
              <textarea
                id="c-msg"
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about your project..."
                className="mt-2 w-full resize-y border-b border-white/30 bg-transparent py-2.5 text-[1rem] text-white placeholder:text-white/30 focus:border-neon focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="v-nav w-full bg-neon px-6 py-4 text-obsidian transition-colors hover:bg-white"
            >
              SUBMIT &gt;&gt;
            </button>

            {sentNote && <p className="v-mono-xs text-neon">{sentNote}</p>}
          </form>
        </div>
      </div>
    </section>
  );
}
