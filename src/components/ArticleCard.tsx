import Link from "next/link";
import Image from "next/image";
import { formatDate } from "@/lib/format";
import type { Article } from "@/lib/types";

export default function ArticleCard({ article }: { article: Article }) {
  return (
    <Link href={`/blog/${article.slug}`} className="group block">
      <div className="relative h-56 overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-shadow hover:shadow-lg">
        {article.cover_image ? (
          <Image
            src={article.cover_image}
            alt={article.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-muted text-muted-foreground">
            <span className="text-sm">No cover</span>
          </div>
        )}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4">
          <span className="text-xs font-semibold uppercase tracking-widest text-gold">
            {article.category?.name ?? "General"}
          </span>
        </div>
      </div>
      <div className="mt-4">
        <h3 className="font-display text-xl font-semibold transition-colors group-hover:text-blood">{article.title}</h3>
        {article.excerpt && <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{article.excerpt}</p>}
        <p className="mt-3 text-xs text-muted-foreground">{formatDate(article.published_at)}</p>
      </div>
    </Link>
  );
}
