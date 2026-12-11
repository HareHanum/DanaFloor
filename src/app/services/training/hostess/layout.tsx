import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "הדרכת מארחות",
  description:
    "חיזוק עמדת הקבלה כנקודת מפתח בחוויית האורח ובניהול הזרימה במסעדה.",
  path: "/services/training/hostess",
});

export default function ServicesTrainingHostessLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
