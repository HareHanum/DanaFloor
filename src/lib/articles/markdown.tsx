import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Renders the small Markdown subset used by article bodies, without raw HTML:
 * "## " and "### " headings, "- " bullet lists, "1. " numbered lists,
 * paragraphs separated by a blank line, **bold**, and [text](url) links.
 */

type Block =
  | { kind: "h2" | "h3" | "p"; text: string }
  | { kind: "ul" | "ol"; items: string[] };

function parseBlocks(source: string): Block[] {
  const blocks: Block[] = [];
  const chunks = source.trim().split(/\n\s*\n/);
  for (const chunk of chunks) {
    const lines = chunk
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length === 0) continue;
    const first = lines[0];
    if (first.startsWith("### ")) {
      blocks.push({ kind: "h3", text: first.slice(4) });
    } else if (first.startsWith("## ")) {
      blocks.push({ kind: "h2", text: first.slice(3) });
    } else if (lines.every((l) => l.startsWith("- "))) {
      blocks.push({ kind: "ul", items: lines.map((l) => l.slice(2)) });
    } else if (lines.every((l) => /^\d+\.\s/.test(l))) {
      blocks.push({ kind: "ol", items: lines.map((l) => l.replace(/^\d+\.\s/, "")) });
    } else {
      blocks.push({ kind: "p", text: lines.join(" ") });
    }
  }
  return blocks;
}

function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const out: ReactNode[] = [];
  const pattern = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let i = 0;
  while ((match = pattern.exec(text)) !== null) {
    if (match.index > last) out.push(text.slice(last, match.index));
    const key = `${keyPrefix}-${i++}`;
    if (match[1] !== undefined) {
      out.push(<strong key={key}>{match[1]}</strong>);
    } else {
      const href = match[3];
      const internal = href.startsWith("/");
      out.push(
        internal ? (
          <Link key={key} href={href} className="text-[var(--accent)] font-medium hover:underline">
            {match[2]}
          </Link>
        ) : (
          <a
            key={key}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--accent)] font-medium hover:underline"
          >
            {match[2]}
          </a>
        ),
      );
    }
    last = pattern.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function ArticleBody({ source }: { source: string }) {
  return (
    <>
      {parseBlocks(source).map((block, index) => {
        const key = `b${index}`;
        switch (block.kind) {
          case "h2":
            return (
              <h2 key={key} className="text-2xl md:text-3xl font-bold mt-12 mb-4">
                {renderInline(block.text, key)}
              </h2>
            );
          case "h3":
            return (
              <h3 key={key} className="text-xl md:text-2xl font-bold mt-8 mb-3">
                {renderInline(block.text, key)}
              </h3>
            );
          case "ul":
            return (
              <ul key={key} className="list-disc pr-6 space-y-2 mb-6">
                {block.items.map((item, i) => (
                  <li key={i}>{renderInline(item, `${key}-${i}`)}</li>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol key={key} className="list-decimal pr-6 space-y-2 mb-6">
                {block.items.map((item, i) => (
                  <li key={i}>{renderInline(item, `${key}-${i}`)}</li>
                ))}
              </ol>
            );
          default:
            return (
              <p key={key} className="mb-6">
                {renderInline(block.text, key)}
              </p>
            );
        }
      })}
    </>
  );
}
