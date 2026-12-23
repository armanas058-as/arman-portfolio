/** Width/height ratio, e.g. "4/5", "16/9" or exact pixel ratio "1954/1202". */
export type Aspect = `${number}/${number}`;

/**
 * A single image or video.
 * Leave `src` empty to show a labelled placeholder; set it to a file in /public
 * (e.g. "/images/work/my-project/cover.jpg") to show the real asset.
 */
export type Media = {
  src?: string;
  kind?: "image" | "video";
  /** Poster frame for videos, e.g. "/videos/lab/clip-poster.jpg" */
  poster?: string;
  alt: string;
  aspect: Aspect;
  /** Where the real file is expected — shown on the placeholder. */
  expectedPath?: string;
};

export type Category =
  | "E-commerce Design"
  | "Product Advertising"
  | "Branding & Visual Identity"
  | "Social Media Creatives"
  | "AI-Generated Visuals"
  | "AI Video Projects"
  | "Print & Poster Design";

/** A titled block of images in a case study. */
export type GalleryGroup = {
  title?: string;
  /** Columns on desktop. 1 = full width. */
  columns?: 1 | 2 | 3 | 4;
  items: Media[];
};

export type Project = {
  slug: string;
  title: string;
  category: Category;
  /** Client or brand name. Omit for personal / self-initiated work. */
  client?: string;
  /** One line, used on cards. */
  summary: string;
  /** true = sample entry. Shows a visible "Sample" label. */
  isSample?: boolean;
  /** true = made with generative AI tools. Shows an "AI-assisted" label. */
  aiAssisted: boolean;
  /** Show on the home page "Selected Work" grid. */
  featured?: boolean;
  year?: string;
  /** Card image (cropped to fit the grid). */
  cover: Media;
  /** Optional wide image for the top of the case study; defaults to `cover`. */
  hero?: Media;
  overview: string;
  objective: string;
  approach: string[];
  /** What was designed / delivered. */
  contribution: string[];
  /** Leave empty to hide the "Tools used" block. */
  tools: string[];
  gallery: GalleryGroup[];
};
