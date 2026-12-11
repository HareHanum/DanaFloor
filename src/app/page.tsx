import { Header, Footer } from "@/components/layout";
import { Hero, Introduction, Services, ForWhom, Testimonials, FAQ, CTA } from "@/components/sections";
import type { Metadata } from "next";
import { jsonLdString, organizationJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "FLOOR D.a.N.A | ייעוץ והדרכות אירוח למסעדות",
  bareTitle: true,
  description:
    "ייעוץ והדרכות שירות ומכירות למצוינות באירוח והגדלת הכנסות במסעדות, בתי קפה, ברים ומלונות. דנה שמרוני - מהשטח לתוצאות. 15+ שנות ניסיון, 50+ עסקים.",
  path: "/",
  socialDescription:
    "ייעוץ והדרכות שירות ומכירות למצוינות באירוח והגדלת הכנסות במסעדות, בתי קפה, ברים ומלונות. דנה שמרוני - מהשטח לתוצאות.",
});

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(organizationJsonLd()) }}
      />
      <Header />
      <main id="main-content">
        <Hero />
        <Introduction />
        <Services />
        <ForWhom />
        <Testimonials />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
