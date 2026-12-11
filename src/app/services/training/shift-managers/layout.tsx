import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: 'הדרכת אחמ"שים ומנהלי משמרת',
  description:
    "כלים לניהול משמרת בזמן אמת, קבלת החלטות תחת לחץ והובלת צוות בצורה ברורה ובטוחה.",
  path: "/services/training/shift-managers",
});

export default function ServicesTrainingShiftManagersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
