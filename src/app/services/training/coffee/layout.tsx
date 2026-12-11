import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "הדרכת קפה",
  description:
    "הדרכה מקצועית שמעלה את רמת הקפה, הדיוק והאחידות – מהאספרסו ועד ההגשה ללקוח.",
  path: "/services/training/coffee",
});

export default function ServicesTrainingCoffeeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
