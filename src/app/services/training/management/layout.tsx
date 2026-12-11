import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "הדרכת מנהלים",
  description:
    "מנהל משמרת טוב הוא לא רק מי שיודע לפתור בעיות – הוא מי שמונע אותן. אני נותנת למנהלים שלכם כלים להוביל, לנהל ולהפיק את המקסימום מהצוות.",
  path: "/services/training/management",
});

export default function ServicesTrainingManagementLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
