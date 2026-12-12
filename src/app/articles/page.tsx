import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { pageMetadata, noIndex } from "@/lib/seo";
import {
  formatArticleDate,
  publishedArticles,
  visibleArticles,
} from "@/lib/articles";

export function generateMetadata(): Metadata {
  return {
    ...pageMetadata({
      title: "מאמרים על שירות, מכירה וניהול במסעדות",
      description:
        "מאמרים מהשטח של דנה שמרוני: הדרכת מלצרים, הגדלת מכירות, ניהול משמרת והקמת מסעדה. כלים מעשיים לבעלי מסעדות, בתי קפה ומלונות.",
      path: "/articles",
    }),
    // Until an article is published, the list is not worth indexing.
    ...(publishedArticles().length === 0 ? { robots: noIndex } : {}),
  };
}

export default function ArticlesPage() {
  const articles = visibleArticles();

  return (
    <main id="main-content">
      <section className="relative pt-32 pb-20 bg-gradient-to-b from-[var(--foreground)] to-[#2a2a2a]">
        <div className="relative z-10 container-custom text-white">
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-[var(--accent)] font-bold text-[2rem] mb-6 block">
              מאמרים
            </span>
            <h1 className="text-4xl md:text-5xl font-bold mb-3">
              שירות, מכירה וניהול במסעדות
            </h1>
            <p className="text-2xl text-white/80 leading-relaxed">
              כלים מעשיים מהפלור, לבעלי מסעדות, בתי קפה ומלונות ולמנהלים שלהם.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-[var(--background)]">
        <div className="container-custom max-w-4xl">
          {articles.length === 0 ? (
            <p className="text-center text-xl text-[var(--text-secondary)]">
              המאמרים הראשונים יעלו בקרוב.
            </p>
          ) : (
            <ul className="grid gap-6">
              {articles.map((article) => (
                <li key={article.slug}>
                  <Link
                    href={`/articles/${article.slug}`}
                    className="group block bg-white rounded-xl p-6 md:p-8 border border-[var(--border-light)] hover:border-[var(--accent)] hover:shadow-lg transition-all duration-300"
                  >
                    <div className="flex items-center gap-3 text-sm text-[var(--text-secondary)] mb-2">
                      <time dateTime={article.date}>
                        {formatArticleDate(article.date)}
                      </time>
                      {article.status === "draft" && (
                        <span className="px-2 py-0.5 rounded-full bg-yellow-100 text-yellow-800 font-medium">
                          טיוטה
                        </span>
                      )}
                    </div>
                    <h2 className="text-2xl md:text-3xl font-bold mb-3 group-hover:text-[var(--accent)] transition-colors">
                      {article.title}
                    </h2>
                    <p className="text-lg text-[var(--text-secondary)] leading-relaxed mb-4">
                      {article.description}
                    </p>
                    <span className="inline-flex items-center gap-2 text-[var(--accent)] font-medium">
                      להמשך קריאה
                      <ArrowLeft size={18} aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </main>
  );
}
