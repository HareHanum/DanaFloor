import type { Metadata } from "next";
import { jsonLdString, pageMetadata, serviceJsonLd } from "@/lib/seo";
import { CONSULTING_DESCRIPTION, CONSULTING_FAQS, CONSULTING_TITLE } from "./content";

export const metadata: Metadata = pageMetadata({
  title: CONSULTING_TITLE,
  description: CONSULTING_DESCRIPTION,
  path: "/services/consulting",
});

export default function ServicesConsultingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = serviceJsonLd({
    name: CONSULTING_TITLE,
    description: CONSULTING_DESCRIPTION,
    path: "/services/consulting",
    faqs: CONSULTING_FAQS,
  });
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }}
      />
      {children}
    </>
  );
}
