import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Header, Footer } from "@/components/layout";

export const metadata: Metadata = pageMetadata({
  title: "צור קשר",
  description:
    "צרו קשר עם דנה שמרוני לייעוץ והדרכות אירוח. תיאום שיחת היכרות חינם לבעלי מסעדות, בתי קפה ומלונות. תגובה תוך 24 שעות.",
  path: "/contact",
  socialTitle: "צור קשר | FLOOR D.a.N.A",
  socialDescription:
    "צרו קשר לייעוץ והדרכות אירוח. תיאום שיחת היכרות חינם לבעלי מסעדות, בתי קפה ומלונות.",
});

export default function ContactLayout({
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
