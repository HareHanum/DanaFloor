import { newWaiterTraining } from "./posts/new-waiter-training";
import { increaseRestaurantSales } from "./posts/increase-restaurant-sales";

/**
 * Articles for /articles.
 *
 * Each article is a file in ./posts with its body written in a small subset of
 * Markdown (see ./markdown.tsx). To add one: copy a post file, give it a new
 * slug, and add it to ALL_ARTICLES below.
 *
 * status "draft": shown only in local development and on Vercel preview
 * deployments, never on the production site, and never in the sitemap.
 * Change it to "published" (with the publish date) once the owner approves.
 */
export interface Article {
  /** URL part: /articles/<slug>. Latin letters, digits and "-". */
  slug: string;
  /** Page title and H1. Put the search phrase near the start. */
  title: string;
  /** Meta description and the summary in the article list (about 150 characters). */
  description: string;
  /** Publish date, YYYY-MM-DD. */
  date: string;
  status: "draft" | "published";
  /** The service page the article leads to. */
  related: { href: string; label: string };
  /** Body in Markdown: "## " headings, "- " and "1. " lists, **bold**, [links](/path). */
  body: string;
}

const ALL_ARTICLES: Article[] = [increaseRestaurantSales, newWaiterTraining];

/** Drafts are visible in development and on Vercel preview deployments only. */
export function showDrafts(): boolean {
  return (
    process.env.NODE_ENV === "development" ||
    process.env.VERCEL_ENV === "preview"
  );
}

/** Articles visible on this deployment, newest first. */
export function visibleArticles(): Article[] {
  const drafts = showDrafts();
  return ALL_ARTICLES.filter((a) => a.status === "published" || drafts).sort(
    (a, b) => b.date.localeCompare(a.date),
  );
}

/** Published articles only (for the sitemap and site links). */
export function publishedArticles(): Article[] {
  return ALL_ARTICLES.filter((a) => a.status === "published").sort((a, b) =>
    b.date.localeCompare(a.date),
  );
}

export function getArticle(slug: string): Article | undefined {
  return visibleArticles().find((a) => a.slug === slug);
}

/** "11 בדצמבר 2026" */
export function formatArticleDate(date: string): string {
  return new Date(`${date}T12:00:00Z`).toLocaleDateString("he-IL", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Jerusalem",
  });
}
