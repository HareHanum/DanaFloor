import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "ייעוץ והדרכת צוות לבתי קפה",
  description:
    "ייעוץ לבתי קפה והדרכת צוות בשטח: שירות מהיר ומדויק בעומס, אחידות בקפה, מכירה טבעית מהקופה ועד השולחן, וניהול משמרות. לבתי קפה עצמאיים, רשתות ועגלות קפה.",
  path: "/services/cafes",
});

export default function ServicesCafesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
