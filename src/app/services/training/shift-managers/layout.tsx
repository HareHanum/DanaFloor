import type { Metadata } from "next";
import { jsonLdString, pageMetadata, serviceJsonLd } from "@/lib/seo";
import {
  SHIFT_MANAGERS_DESCRIPTION,
  SHIFT_MANAGERS_FAQS,
  SHIFT_MANAGERS_TITLE,
} from "./content";

const PATH = "/services/training/shift-managers";

export const metadata: Metadata = pageMetadata({
  title: SHIFT_MANAGERS_TITLE,
  description: SHIFT_MANAGERS_DESCRIPTION,
  path: PATH,
});

export default function ServicesTrainingShiftManagersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = serviceJsonLd({
    name: SHIFT_MANAGERS_TITLE,
    description: SHIFT_MANAGERS_DESCRIPTION,
    path: PATH,
    faqs: SHIFT_MANAGERS_FAQS,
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
