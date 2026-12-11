import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SITE_NAME, SITE_URL, jsonLdString, noIndex, pageMetadata } from "@/lib/seo";
import { formatArticleDate, getArticle, visibleArticles } from "@/lib/articles";
import { ArticleBody } from "@/lib/articles/markdown";

// Only the articles listed at build time exist; any other slug is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return visibleArticles().map((a) => ({ slug: a.slug }));
}

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  const base = pageMetadata({
    title: article.title,
    description: article.description,
    path: `/articles/${article.slug}`,
  });
  return {
    ...base,
    openGraph: {
      ...base.openGraph,
      type: "article",
      publishedTime: article.date,
      authors: ["דנה שמרוני"],
    },
    ...(article.status === "draft" ? { robots: noIndex } : {}),
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const url = `${SITE_URL}/articles/${article.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    datePublished: article.date,
    inLanguage: "he-IL",
    mainEntityOfPage: url,
    url,
    image: `${SITE_URL}/opengraph-image`,
    author: { "@type": "Person", "@id": `${SITE_URL}/#dana`, name: "דנה שמרוני", url: `${SITE_URL}/about` },
    publisher: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: SITE_NAME },
  };

  return (
    <main id="main-content">
      {article.status === "published" && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }}
        />
      )}

      <section className="relative pt-32 pb-16 bg-gradient-to-b from-[var(--foreground)] to-[#2a2a2a]">
        <div className="relative z-10 container-custom text-white">
          <div className="max-w-3xl mx-auto">
            <Link
              href="/articles"
              className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-8 transition-colors text-sm font-medium"
            >
              <ArrowRight size={16} aria-hidden="true" />
              <span>לכל המאמרים</span>
            </Link>
            {article.status === "draft" && (
              <p className="mb-4 inline-block px-3 py-1 rounded-full bg-yellow-100 text-yellow-800 text-sm font-medium">
                טיוטה: לא מוצגת באתר החי
              </p>
            )}
            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
              {article.title}
            </h1>
            <p className="text-white/70">
              דנה שמרוני ·{" "}
              <time dateTime={article.date}>{formatArticleDate(article.date)}</time>
            </p>
          </div>
        </div>
      </section>

      <article className="section-padding bg-[var(--background)]">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-lg md:text-xl leading-relaxed text-[var(--text-primary)]">
            <ArticleBody source={article.body} />
          </div>
        </div>
      </article>

      <section className="section-padding bg-[var(--foreground)] text-white">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              רוצים ליישם את זה אצלכם?
            </h2>
            <p className="text-white/70 text-lg mb-8">
              בואו נדבר ונבין יחד מה נכון לעסק שלכם.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn btn-accent text-lg px-8 py-4">
                לתיאום שיחת היכרות
              </Link>
              <Link
                href={article.related.href}
                className="btn border-2 border-white text-white hover:bg-white hover:text-[var(--foreground)] text-lg px-8 py-4 transition-all duration-300"
              >
                <span className="flex items-center gap-2">
                  {article.related.label}
                  <ArrowLeft size={18} aria-hidden="true" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
