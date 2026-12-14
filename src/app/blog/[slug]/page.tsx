import Link from "next/link";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { formatDate } from "@/lib/format";
import { getArticleBySlug, getCommentsForArticle, getLikeCount, getRelatedArticles } from "@/lib/db";
import { createServerSupabaseClient } from "@/lib/supabase";
import ArticleCard from "@/components/ArticleCard";
import ArticleRenderer from "@/components/ArticleRenderer";
import LikeButton from "@/components/LikeButton";
import CommentSection from "@/components/CommentSection";
import ShareButtons from "@/components/ShareButtons";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const supabase = createServerSupabaseClient();
  const article = await getArticleBySlug(supabase, slug);
  if (!article) return { title: "Article not found" };
  const description = (article.excerpt || article.content.replace(/[#\n]/g, " ").slice(0, 160));
  return {
    title: article.title,
    description,
    openGraph: {
      title: article.title,
      description,
      type: "article",
      publishedTime: article.published_at ?? undefined,
      images: article.cover_image ? [article.cover_image] : undefined,
    },
  };
}


interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const supabase = createServerSupabaseClient();
  const article = await getArticleBySlug(supabase, slug);
  if (!article) notFound();

  const comments = await getCommentsForArticle(supabase, article.id);
  const likeCount = await getLikeCount(supabase, article.id);
  const related = await getRelatedArticles(supabase, article, 3);

  return (
    <main className="mx-auto max-w-4xl px-4 py-12 md:px-6">
      <Link href="/blog" className="text-sm font-medium text-muted-foreground transition-colors hover:text-blood">
        ← Back to the blog
      </Link>

      <article className="mt-6">
        {article.cover_image && (
          <div className="relative h-72 w-full overflow-hidden rounded-xl border border-border md:h-96">
            <Image
              src={article.cover_image}
              alt={article.title}
              fill
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover"
            />
          </div>
        )}

        <div className="mt-8">
          <span className="text-xs font-semibold uppercase tracking-widest text-blood">
            {article.category?.name ?? "General"}
          </span>
          <h1 className="mt-2 font-display text-4xl font-bold md:text-5xl">{article.title}</h1>
          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <span>By {article.author?.email ?? "BLOODLINE"}</span>
            <span>·</span>
            <span>{formatDate(article.published_at ?? article.created_at)}</span>
            <span>·</span>
            <span>{likeCount} likes</span>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-4 border-y border-border py-4">
            <LikeButton articleId={article.id} initialCount={likeCount} />
            <ShareButtons title={article.title} />
          </div>
        </div>

        <div className="prose mt-10">
          <ArticleRenderer content={article.content} />
        </div>
      </article>

      <CommentSection articleId={article.id} initialComments={comments} />

      {related.length > 0 && (
        <section className="mt-16 border-t border-border pt-10">
          <h2 className="font-display text-2xl font-bold">Related articles</h2>
          <div className="mt-6 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {related.map((a) => (
              <ArticleCard key={a.id} article={a} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
