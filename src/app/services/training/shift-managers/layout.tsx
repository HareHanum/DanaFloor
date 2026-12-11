import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: 'הדרכת אחמ"שים ומנהלי משמרת',
  description:
    'הדרכת אחמ"שים ומנהלי משמרת במסעדות ובתי קפה: ניהול קצב המשמרת, קבלת החלטות תחת לחץ, הובלת צוות ופתרון תקלות בזמן אמת.',
  path: "/services/training/shift-managers",
});

export default function ServicesTrainingShiftManagersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
