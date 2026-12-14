"use client";

import { useEffect, useState } from "react";
import ArticleForm from "../../new/ArticleForm";
import { getBrowserClient } from "@/lib/browser-client";
import type { Article } from "@/lib/types";

export default function EditArticleForm({ articleId }: { articleId: string }) {
  const [article, setArticle] = useState<Article | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const supabase = getBrowserClient();
        const { data } = await supabase
          .from("articles")
          .select("*, category:categories(id, name, slug)")
          .eq("id", articleId)
          .maybeSingle();
        if (!cancelled && data) setArticle(data as unknown as Article);
      } catch {
        /* ignore */
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [articleId]);

  if (loading) return <div className="p-10 text-center text-muted-foreground">Loading…</div>;
  if (!article) return <div className="p-10 text-center">Article not found.</div>;
  return <ArticleForm article={article} />;
}
