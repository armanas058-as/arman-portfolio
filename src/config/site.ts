export const site = {
  name: "Arman Shaikh",
  wordmark: "beyond.",
  role: "Graphic Designer & AI-Assisted Visual Creator",
  concept: "Beyond the Frame",
  edition: "Portfolio — 2026",
  location: "Mumbai, India",
  experience: "2.5 years",
  availability: "Available for Freelance & Full-Time",
  description:
    "Portfolio of Arman Shaikh — Mumbai-based graphic designer and AI-assisted visual creator working across e-commerce design, product advertising, branding, print collateral, social media creatives, and AI-generated image and video.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : "http://localhost:3000"),
  contact: {
    email: "armanas058@gmail.com",
    phone: "+91 9137 2377 04",
    behance: "https://www.behance.net/armanshaikh27",
    linkedin: "https://www.linkedin.com/in/arman-shaikh-a4714b298/",
    cv: "/cv/arman-shaikh-cv.pdf",
  },
} as const;

export const navigation = [
  { label: "WORK", href: "/work" },
  { label: "ABOUT", href: "/about" },
  { label: "AI LAB", href: "/lab" },
  { label: "CONTACT", href: "/contact" },
] as const;
