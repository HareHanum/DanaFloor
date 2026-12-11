import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "הדרכת שירות",
  description:
    "הדרכה מקיפה שמבנה שפת שירות אחידה וברורה לצוות, החל מהמפגש הראשון עם האורח ועד שלב סיום החוויה.",
  path: "/services/training/service",
});

export default function ServicesTrainingServiceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
