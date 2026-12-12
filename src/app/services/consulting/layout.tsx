import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "ייעוץ למסעדות ובתי קפה",
  description:
    "ייעוץ למסעדות ובתי קפה מהשטח: יום אבחון בזמן שירות, דוח עם המלצות מעשיות, ספר נהלים וכלים לניהול משמרת, לשיפור השירות והמכירה.",
  path: "/services/consulting",
});

export default function ServicesConsultingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
