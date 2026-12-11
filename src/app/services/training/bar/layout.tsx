import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "הדרכת ברמנים ושירות בר",
  description:
    "ייעול העבודה בבר, חיזוק נוכחות מקצועית ושיפור איכות השירות גם בשעות שיא.",
  path: "/services/training/bar",
});

export default function ServicesTrainingBarLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
