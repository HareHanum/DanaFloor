import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "הדרכת שירות למלצרים וצוותי מסעדות",
  description:
    "הדרכת שירות למלצרים בשטח: שפת שירות אחידה לצוות, מקבלת האורח ועד סיום הביקור. סימולציות, תרגול במשמרת אמיתית ופידבק בזמן אמת.",
  path: "/services/training/service",
});

export default function ServicesTrainingServiceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
