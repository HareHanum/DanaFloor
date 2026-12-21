import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Header, Footer } from "@/components/layout";

export const metadata: Metadata = pageMetadata({
  title: "אודות דנה שמרוני",
  description:
    "דנה שמרוני - 15+ שנות ניסיון בניהול והדרכת צוותים במסעדות ובתי קפה. מהפלור אל הליווי - הסיפור של יועצת האירוח המובילה בישראל.",
  path: "/about",
  // A real photo of Dana, so search engines and AI assistants match her name to her face.
  image: "/media/main-hero.jpeg",
  socialTitle: "אודות דנה שמרוני | FLOOR D.a.N.A",
  socialDescription:
    "15+ שנות ניסיון בניהול והדרכת צוותים במסעדות ובתי קפה. גדלתי בפלור, עבדתי בכל תפקיד – ואני יודעת בדיוק מה גורם למקום לעבוד טוב באמת.",
});

export default function AboutLayout({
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
