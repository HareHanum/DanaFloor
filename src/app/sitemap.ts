import type { MetadataRoute } from "next";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/types/database";
import { SITE_URL } from "@/lib/seo";
import { publishedArticles } from "@/lib/articles";

// Rebuilt at most once an hour, so new published courses show up without a deploy.
export const revalidate = 3600;

const TRAINING_PAGES = [
  "service",
  "sales",
  "roles",
  "shift-managers",
  "hospitality",
  "hostess",
  "menu",
  "bar",
  "coffee",
  "wine",
];

// Every public, indexable page. Login, account, course player, admin and
// unsubscribe pages are left out on purpose (they are "noindex").
const STATIC_PAGES: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/services", priority: 0.9 },
  { path: "/services/training", priority: 0.9 },
  ...TRAINING_PAGES.map((p) => ({ path: `/services/training/${p}`, priority: 0.8 })),
  { path: "/services/consulting", priority: 0.8 },
  { path: "/services/establishment", priority: 0.8 },
  { path: "/services/results", priority: 0.8 },
  { path: "/services/cafes", priority: 0.8 },
  { path: "/services/hotels", priority: 0.8 },
  { path: "/catalog", priority: 0.8 },
  { path: "/about", priority: 0.8 },
  { path: "/contact", priority: 0.8 },
  { path: "/floor-guide", priority: 0.7 },
  { path: "/privacy", priority: 0.2 },
  { path: "/terms", priority: 0.2 },
  { path: "/refund", priority: 0.2 },
  { path: "/accessibility", priority: 0.2 },
];

async function publishedCourses(): Promise<MetadataRoute.Sitemap> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return [];
  try {
    // Anonymous client: row-level security returns published courses only.
    const supabase = createClient<Database>(url, key, {
      auth: { persistSession: false },
    });
    const { data, error } = await supabase
      .from("courses")
      .select("slug, updated_at")
      .eq("status", "published")
      .order("sort_order");
    if (error || !data) return [];
    return data.map((c) => ({
      url: `${SITE_URL}/catalog/${encodeURIComponent(c.slug)}`,
      lastModified: new Date(c.updated_at),
      priority: 0.8,
    }));
  } catch {
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages: MetadataRoute.Sitemap = STATIC_PAGES.map(({ path, priority }) => ({
    url: path === "/" ? SITE_URL : `${SITE_URL}${path}`,
    priority,
  }));
  // The article list is listed only once there is a published article to show.
  const published = publishedArticles();
  const articles: MetadataRoute.Sitemap =
    published.length === 0
      ? []
      : [
          { url: `${SITE_URL}/articles`, priority: 0.7 },
          ...published.map((a) => ({
            url: `${SITE_URL}/articles/${a.slug}`,
            lastModified: new Date(a.date),
            priority: 0.7,
          })),
        ];
  return [...pages, ...articles, ...(await publishedCourses())];
}
