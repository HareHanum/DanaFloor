import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "הדרכת מכירות למלצרים",
  description:
    "הדרכת מכירות למלצרים: אפסייל טבעי ולא דוחף, משפטי מכירה לפי סוגי אורחים והגדלת החשבון הממוצע, כחלק מהשירות. תרגול במשמרת אמיתית.",
  path: "/services/training/sales",
});

export default function ServicesTrainingSalesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
