import type { Media } from "./types";

/**
 * ─────────────────────────────────────────────────────────────
 *  AI CREATIVE LAB — showcases on the home page (#lab).
 * ─────────────────────────────────────────────────────────────
 *  Put files in /public/images/lab/ or /public/videos/lab/ and set `src`.
 *  For videos set kind: "video" and (optionally) a poster image.
 */
export type LabShowcase = {
  id: string;
  title: string;
  description: string;
  /** Tools from the toolkit typically used for this kind of work. */
  tools: string[];
  media: Media;
  /** Which project the visual comes from, linked to its case study. */
  source?: { label: string; slug: string };
};

const banner = (file: string, alt: string, aspect: Media["aspect"]): Media => ({
  src: `/images/work/ayka-web-banners/${file}.jpg`,
  alt,
  aspect,
  kind: "image",
});
const film = (file: string, alt: string): Media => ({
  src: `/videos/work/ayka-ai-product-films/${file}.mp4`,
  poster: `/videos/work/ayka-ai-product-films/${file}-poster.jpg`,
  alt,
  aspect: "16/9",
  kind: "video",
});

export const labShowcases: LabShowcase[] = [
  {
    id: "image-generation",
    title: "AI Image Generation",
    description:
      "Concept imagery generated from carefully written prompts — exploring light, material and composition, then curated down to the frames worth refining.",
    tools: ["ChatGPT", "Adobe Firefly", "Nano Banana"],
    media: banner("desktop-01", "AI-generated scene: a champagne satin bed on still water", "1829/860"),
    source: { label: "AYKA website banners", slug: "ayka-web-banners" },
  },
  {
    id: "product-photography",
    title: "AI Product Photography",
    description:
      "Studio-style product scenes built with generative tools — here, a tea spill on a mattress protector to show it at work.",
    tools: ["Adobe Firefly", "Nano Banana", "Adobe Photoshop"],
    media: banner("desktop-07", "AI-generated product scene: tea spilling on a mattress protector", "1831/859"),
    source: { label: "AYKA website banners", slug: "ayka-web-banners" },
  },
  {
    id: "lifestyle-visuals",
    title: "AI Lifestyle Visuals",
    description:
      "Bedrooms, family moments and everyday scenes generated as lifestyle settings for home-textile banners.",
    tools: ["Google Gemini", "ChatGPT", "Adobe Photoshop"],
    media: banner("mobile-02", "AI-generated lifestyle scene: a family on a freshly made bed", "1125/720"),
    source: { label: "AYKA website banners", slug: "ayka-web-banners" },
  },
  {
    id: "video-generation",
    title: "AI Video Generation",
    description:
      "Short generated product films — fabric close-ups, filling, softness and comfort — made to bring motion to product communication.",
    tools: ["Veo", "AI video tools"],
    media: film("05", "AI-generated film of a cooling pillow"),
    source: { label: "AYKA AI product films", slug: "ayka-ai-product-films" },
  },
  {
    id: "advertising-concepts",
    title: "AI-Assisted Advertising Concepts",
    description:
      "AI-generated footage shaped into an advert: a product demonstration, on-screen messaging and an offer card in one short film.",
    tools: ["Veo", "AI video tools"],
    media: film("06", "AI-generated ad film for a quilted mattress protector"),
    source: { label: "AYKA AI product films", slug: "ayka-ai-product-films" },
  },
];

export const labProcess = [
  {
    step: "01",
    title: "Brief & reference",
    text: "Clarify the product, the audience and the feeling the image needs. Collect references for light, colour and composition.",
  },
  {
    step: "02",
    title: "Prompt & generate",
    text: "Write and iterate prompts, generating many variations to explore directions quickly.",
  },
  {
    step: "03",
    title: "Curate & refine",
    text: "Select the strongest results and refine them in Photoshop — fixing details, matching light and correcting the product.",
  },
  {
    step: "04",
    title: "Compose & deliver",
    text: "Combine generated assets with traditional layout, typography and branding to produce the final creative.",
  },
];
