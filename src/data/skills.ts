/**
 * Skills & toolkit. No percentages — just what is used and how.
 * `level: "basic"` marks tools with working (not advanced) knowledge.
 */
export type Skill = { name: string; note: string; level?: "basic" };
export type SkillGroup = { id: string; title: string; caption: string; items: Skill[] };

export const skillGroups: SkillGroup[] = [
  {
    id: "traditional",
    title: "Traditional Design",
    caption: "The foundation — precision, layout and finishing.",
    items: [
      { name: "Adobe Photoshop", note: "Retouching, colour grading, compositing, listing images and final finishing." },
      { name: "Adobe Illustrator", note: "Vector graphics, icons, logos and layout." },
      { name: "CorelDRAW", note: "Vector design and print-ready layouts." },
      { name: "Adobe Lightroom", note: "Colour grading, tonal balance and photographic finishing." },
      { name: "Adobe InDesign", note: "Multi-page catalogues, brochures and print layout." },
      { name: "Canva", note: "Fast, template-based social and marketing content." },
      { name: "Adobe Premiere Pro", note: "Video editing and trimming.", level: "basic" },
      { name: "CapCut", note: "Short-form social and product video edits." },
      { name: "Blender", note: "Basic 3D exploration.", level: "basic" },
    ],
  },
  {
    id: "ai",
    title: "AI Creative Tools",
    caption: "Exploration, generation and speed.",
    items: [
      { name: "ChatGPT", note: "Prompt development, ideation and image generation." },
      { name: "Adobe Firefly", note: "Generative imagery and generative fill inside the Adobe workflow." },
      { name: "Google Gemini", note: "Ideation and image generation." },
      { name: "Nano Banana", note: "AI image generation and editing." },
      { name: "Veo", note: "AI video generation." },
      { name: "AI Video Generation", note: "Other generative video tools for short clips." },
    ],
  },
  {
    id: "skills",
    title: "Additional Skills",
    caption: "How the tools are put to work.",
    items: [
      { name: "E-commerce Design", note: "Marketplace listing images for Amazon and Flipkart." },
      { name: "Product Advertising", note: "Product-led creatives and key visuals." },
      { name: "Visual Composition", note: "Balancing product, space, light and type." },
      { name: "Prompt Engineering", note: "Writing and iterating prompts for consistent results." },
      { name: "Photo Manipulation", note: "Compositing, cleanup and realistic edits." },
      { name: "Creative Direction", note: "Setting the visual idea and keeping it consistent." },
    ],
  },
];

export const disciplines = [
  "E-commerce Design",
  "Product Advertising",
  "Branding & Identity",
  "Social Media Creatives",
  "AI-Generated Visuals",
  "AI Video",
];
