import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "ייעוץ וליווי ניהולי",
  description:
    "אבחון, ייעוץ ושיפור ביצועים למסעדות קיימות. כדי שמסעדה תצליח, האוכל הוא רק חצי מהסיפור. החצי השני הוא הקצב, השירות והניהול.",
  path: "/services/consulting",
});

export default function ServicesConsultingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
