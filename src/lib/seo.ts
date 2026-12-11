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
          "ייעוץ והדרכות שירות ומכירות למסעדות, בתי קפה, ברים ומלונות.",
        telephone: "+972526589291",
        email: "dana@floor-dana.com",
        areaServed: { "@type": "Country", name: "Israel" },
        knowsLanguage: "he",
        founder: { "@id": `${SITE_URL}/#dana` },
        sameAs: ["https://www.instagram.com/danashimroni/"],
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#dana`,
        name: "דנה שמרוני",
        jobTitle: "יועצת אירוח",
        url: `${SITE_URL}/about`,
        worksFor: { "@id": `${SITE_URL}/#organization` },
        sameAs: ["https://www.instagram.com/danashimroni/"],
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
