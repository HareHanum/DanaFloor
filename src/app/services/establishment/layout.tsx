import type { Metadata } from "next";
import { jsonLdString, pageMetadata, serviceJsonLd } from "@/lib/seo";
import {
  ESTABLISHMENT_DESCRIPTION,
  ESTABLISHMENT_FAQS,
  ESTABLISHMENT_TITLE,
} from "./content";

const PATH = "/services/establishment";

export const metadata: Metadata = pageMetadata({
  title: `${ESTABLISHMENT_TITLE}: הכשרת צוות לפני הפתיחה`,
  description: ESTABLISHMENT_DESCRIPTION,
  path: PATH,
});

export default function ServicesEstablishmentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = serviceJsonLd({
    name: ESTABLISHMENT_TITLE,
    description: ESTABLISHMENT_DESCRIPTION,
    path: PATH,
    faqs: ESTABLISHMENT_FAQS,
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
