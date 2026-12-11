import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "הדרכת מכירה",
  description:
    "הדרכה שמלמדת את הצוות למכור בצורה אלגנטית, טבעית ולא דוחפת – כחלק בלתי נפרד מהשירות.",
  path: "/services/training/sales",
});

export default function ServicesTrainingSalesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
