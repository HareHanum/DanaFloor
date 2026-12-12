import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "הדרכת מארחות למסעדות",
  description:
    "הדרכת מארחות למסעדות: ניהול הושבות לפי קצב הסרוויס, קבלת אורחים, ניהול זמני המתנה ועבודה עם מערכות הזמנות, בתיאום עם הפלור והמטבח.",
  path: "/services/training/hostess",
});

export default function ServicesTrainingHostessLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
