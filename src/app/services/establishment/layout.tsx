import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "ליווי הקמת מסעדה ובית קפה",
  description:
    "ליווי הקמת מסעדה ובית קפה, מגיבוש הנהלים ועד הפתיחה: ספר מסעדה, גיוס והדרכת צוות, יום שטח לפני פתיחה וליווי צמוד בימים הראשונים.",
  path: "/services/establishment",
});

export default function ServicesEstablishmentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
