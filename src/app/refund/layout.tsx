import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Header, Footer } from "@/components/layout";

export const metadata: Metadata = pageMetadata({
  title: "מדיניות ביטולים והחזרים",
  description:
    "מדיניות הביטולים וההחזרים בקורסים הדיגיטליים של FLOOR D.a.N.A.",
  path: "/refund",
});

export default function RefundLayout({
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
