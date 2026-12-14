import { sanitizeHtml } from "@/lib/sanitize";

export default function ArticleRenderer({ content }: { content: string }) {
  const html = sanitizeHtml(content);
  return <div className="article-content" dangerouslySetInnerHTML={{ __html: html }} />;
}
