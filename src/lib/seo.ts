import type { Metadata } from "next";

// The canonical host. Every alternate domain redirects here (next.config.ts).
export const SITE_URL = "https://floor-dana.com";
export const SITE_NAME = "FLOOR D.a.N.A";

interface PageMetadataInput {
  title: string;
  description: string;
  /** Path of the page, starting with "/". Becomes the canonical URL and og:url. */
  path: string;
  /** Title for social previews, if it should differ from the page title. */
  socialTitle?: string;
  /** Description for social previews, if it should differ from the page description. */
  socialDescription?: string;
  /** Image for social previews. Defaults to the site-wide generated image. */
  image?: string;
  /** Use the title as is, without the " | FLOOR D.a.N.A" suffix. */
  bareTitle?: boolean;
}

/**
 * Metadata for an indexable page: title, description, canonical URL, and the
 * Open Graph and Twitter previews.
 *
 * Next.js replaces a parent's `openGraph` and `twitter` objects instead of
 * merging them, so every page sets the full objects here. Without a canonical
 * per page, Google may pick another URL (a "?pid=" link, a second domain).
 */
export function pageMetadata({
  title,
  description,
  path,
  socialTitle,
  socialDescription,
  image,
  bareTitle,
}: PageMetadataInput): Metadata {
  const fullTitle = bareTitle ? title : `${title} | ${SITE_NAME}`;
  const ogTitle = socialTitle ?? fullTitle;
  const ogDescription = socialDescription ?? description;
  // A page's own openGraph object drops the image inherited from the root
  // opengraph-image.tsx, so point at the generated images explicitly.
  const ogImages = [{ url: image ?? "/opengraph-image", alt: ogTitle }];
  const twitterImages = [image ?? "/twitter-image"];

  return {
    // Absolute, so the brand suffix is added the same way at any nesting depth
    // (a plain string title in a nested layout drops the root's template).
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "he_IL",
      siteName: SITE_NAME,
      url: path,
      title: ogTitle,
      description: ogDescription,
      images: ogImages,
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: ogDescription,
      images: twitterImages,
    },
  };
}

/** For pages that must stay out of search results (login, account, admin). */
export const noIndex: Metadata["robots"] = {
  index: false,
  follow: false,
  googleBot: { index: false, follow: false },
};

/** Organization and website, as structured data for the home page. */
export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        alternateName: ["FLOOR DANA", "פלור דנה", "דנה שמרוני"],
        url: SITE_URL,
        logo: `${SITE_URL}/icon-512.png`,
        image: `${SITE_URL}/opengraph-image`,
        description:
          "ייעוץ והדרכות שירות ומכירות למסעדות, בתי קפה, ברים ומלונות. 15+ שנות ניסיון, 50+ עסקים שלוו ו-400+ אנשי צוות שהודרכו.",
        priceRange: "1,500-2,500 ₪ להדרכה, לפני מע\"מ",
        knowsAbout: [
          "הדרכת מלצרים",
          "הדרכת שירות ומכירות למסעדות",
          "ייעוץ למסעדות ובתי קפה",
          "ליווי פתיחת מסעדה",
          "הדרכת אחמ\"שים ומנהלי משמרת",
          "הדרכת מארחות",
        ],
        telephone: "+972526589291",
        email: "dana@floor-dana.com",
        areaServed: { "@type": "Country", name: "Israel" },
        knowsLanguage: "he",
        founder: { "@id": `${SITE_URL}/#dana` },
        sameAs: [
          "https://www.instagram.com/danashimroni/",
          "https://www.facebook.com/profile.php?id=61588546539188",
        ],
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#dana`,
        name: "דנה שמרוני",
        alternateName: "Dana Shimroni",
        image: `${SITE_URL}/media/main-hero.jpeg`,
        jobTitle: "יועצת אירוח",
        description:
          "יועצת אירוח ומייסדת FLOOR D.a.N.A. 15+ שנות ניסיון בפלור, בניהול ובהדרכת צוותים במסעדות ובבתי קפה.",
        url: `${SITE_URL}/about`,
        worksFor: { "@id": `${SITE_URL}/#organization` },
        // Lists Dana as a lecturer on service, hospitality and running a
        // restaurant team: a third-party source that confirms her expertise.
        subjectOf: {
          "@type": "WebPage",
          url: "https://ext.shenkar.ac.il/courses/88",
          name: "מסעדנים מלמדים מסעדנות | שנקר לימודי חוץ",
        },
        sameAs: [
          "https://www.instagram.com/danashimroni/",
          "https://www.facebook.com/dana.shimroni",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: SITE_NAME,
        url: SITE_URL,
        inLanguage: "he-IL",
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
    ],
  };
}

/**
 * Serialises structured data for a <script type="application/ld+json"> tag.
 * Escapes "<" so text from the database cannot close the script tag.
 */
export function jsonLdString(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

interface ServiceJsonLdInput {
  /** The service name, as in the page title. */
  name: string;
  description: string;
  /** Path of the service page, starting with "/". */
  path: string;
  /** Questions and answers shown on the page, word for word. */
  faqs?: { question: string; answer: string }[];
}

/**
 * A service page as structured data: the service, offered by the
 * organization on the home page, and the page's questions and answers.
 * Search engines and AI search tools read these to match the page to
 * questions such as "who can train my waiters".
 */
export function serviceJsonLd({ name, description, path, faqs }: ServiceJsonLdInput) {
  const url = `${SITE_URL}${path}`;
  const graph: Record<string, unknown>[] = [
    {
      "@type": "Service",
      "@id": `${url}#service`,
      name,
      description,
      url,
      serviceType: name,
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: { "@type": "Country", name: "Israel" },
      inLanguage: "he-IL",
    },
  ];
  if (faqs && faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      url,
      inLanguage: "he-IL",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}
