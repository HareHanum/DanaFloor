import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "הדרכות תפקיד",
  description:
    "כל תפקיד דורש ידע וכישורים שונים. אני מעבירה הדרכות ייעודיות שמתאימות בדיוק לתפקיד – מלצר, ברמן, מארחת או כל תפקיד אחר בפלור.",
  path: "/services/training/roles",
});

export default function ServicesTrainingRolesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
