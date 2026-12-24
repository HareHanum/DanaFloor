import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Header, Footer } from "@/components/layout";

export const metadata: Metadata = pageMetadata({
  title: "הצהרת נגישות",
  description:
    "הצהרת הנגישות של אתר FLOOR D.a.N.A – מה הונגש באתר, איך משתמשים בתפריט הנגישות, מה עדיין לא נגיש ולמי פונים.",
  path: "/accessibility",
});

export default function AccessibilityLayout({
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
