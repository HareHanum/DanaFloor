import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Header, Footer } from "@/components/layout";

// Metadata for /services itself. Each page under /services has its own
// layout.tsx with its own title, description and canonical URL.
export const metadata: Metadata = pageMetadata({
  title: "שירותים",
  description:
    "שירותי ייעוץ והדרכה לעסקי אירוח - ייעוץ למסעדות, הדרכות לצוותים, ליווי הקמה ושיפור תוצאות. פתרונות מותאמים אישית לכל עסק.",
  path: "/services",
  socialDescription:
    "ייעוץ והדרכה לעסקי אירוח - מסעדות, בתי קפה, מלונות וברים. פתרונות מותאמים אישית להצלחת העסק שלך.",
});

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}
