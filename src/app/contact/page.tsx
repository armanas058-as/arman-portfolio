import type { Metadata } from "next";
import { ContactVertical } from "@/components/sections/ContactVertical";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Arman Shaikh — Mumbai-based Graphic Designer & AI-Assisted Visual Creator.",
};

export default function ContactPage() {
  return <ContactVertical />;
}
