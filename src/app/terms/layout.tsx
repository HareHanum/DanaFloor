import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Header, Footer } from "@/components/layout";

export const metadata: Metadata = pageMetadata({
  title: "תקנון אתר",
  description:
    "תנאי השימוש באתר FLOOR D.a.N.A – תקנון האתר, זכויות קניין רוחני, הגבלת אחריות ותנאים כלליים.",
  path: "/terms",
});

export default function TermsLayout({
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
