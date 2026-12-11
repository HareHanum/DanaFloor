import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "הדרכות לצוותים",
  description:
    "הצוות שלכם הוא הפנים של העסק. הדרכות שירות, מכירה, אירוח וניהול משמרת שנותנות לצוות את הביטחון, הכלים והידע לתת שירות יוצא מן הכלל ולמכור בלי להתאמץ.",
  path: "/services/training",
});

export default function ServicesTrainingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
