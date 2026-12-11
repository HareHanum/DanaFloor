import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Header, Footer } from "@/components/layout";

export const metadata: Metadata = pageMetadata({
  title: "מדיניות פרטיות",
  description:
    "מדיניות הפרטיות של אתר FLOOR D.a.N.A – כיצד אנו אוספים, משתמשים ומגנים על המידע האישי שלך.",
  path: "/privacy",
});

export default function PrivacyLayout({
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
