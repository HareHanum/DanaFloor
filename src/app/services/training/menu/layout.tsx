import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "הדרכת תפריט",
  description:
    "העמקת היכרות הצוות עם התפריט וחיזוק הביטחון בהצגת מנות, משקאות והתאמות לאורחים שונים.",
  path: "/services/training/menu",
});

export default function ServicesTrainingMenuLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
