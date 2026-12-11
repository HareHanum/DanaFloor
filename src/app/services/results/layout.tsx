import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "שיפור תוצאות",
  description:
    "לא צריכים ליווי ארוך? יום אחד בשטח יכול לשנות הכל. אני מגיעה, מזהה, משפרת בלייב ונותנת לכם כלים להמשיך לבד.",
  path: "/services/results",
});

export default function ServicesResultsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
