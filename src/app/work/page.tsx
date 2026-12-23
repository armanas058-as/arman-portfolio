import type { Metadata } from "next";
import { WorkVertical } from "@/components/work/WorkVertical";

export const metadata: Metadata = {
  title: "Work",
  description:
    "All 18 projects by Arman Shaikh — branding, e-commerce listings, print collateral, key art, social media creatives, and AI-assisted visuals.",
};

export default function WorkPage() {
  return <WorkVertical />;
}
