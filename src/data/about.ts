import type { Media } from "./types";

/**
 * About copy. Only facts provided by Arman or verified from his profiles are stated here —
 * no invented education, awards, clients or testimonials.
 */
export const aboutCopy = {
  eyebrow: "Mumbai, India · 2.5 yrs experience",
  headline: ["Where commercial", "craft meets", "AI-assisted", "image-making."],
  intro: [
    "I’m a Mumbai-based graphic designer with 2.5 years of commercial experience, combining foundational design craft with modern AI-assisted creative workflows.",
    "My work spans commercial visual communication — e-commerce product listings for Amazon and Flipkart, bedding, bedsheet, comforter and home-textile creatives, product advertising, lifestyle composition, branding, print collateral and social media content. Alongside that I create AI-generated images and video, and refine those assets with traditional design tools.",
  ],
  experience: [
    {
      role: "Graphic Designer",
      company: "Kamal Product Co",
      period: "August 2024 – Present",
      location: "Mumbai, India",
    },
  ],
  pillars: [
    {
      title: "Background",
      text: "2.5 years of commercial graphic design in Mumbai: listing images, product ads, lifestyle visuals, brand identities, print collateral and social creatives — with deep focus on home textiles and furniture.",
    },
    {
      title: "Philosophy",
      text: "Good commercial design is clear before it is clever. Every visual should make a product easier to understand — and easier to want.",
    },
    {
      title: "Approach",
      text: "Traditional tools for precision, AI tools for exploration. Generated material is curated, refined and composited until it meets a professional standard — and it is always labelled honestly.",
    },
  ],
};

/** Replace with a real portrait: put the file at /public/images/about/portrait.jpg and set `src`. */
export const portrait: Media = {
  src: "/images/about/portrait.jpg",
  alt: "Portrait of Arman Shaikh",
  aspect: "1/1",
};
