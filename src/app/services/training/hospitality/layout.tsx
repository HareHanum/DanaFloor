import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "הדרכת אירוח",
  description:
    "יצירת חוויית אירוח אנושית, חמה וזכירה – מעבר לביצוע טכני של שירות.",
  path: "/services/training/hospitality",
});

export default function ServicesTrainingHospitalityLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
