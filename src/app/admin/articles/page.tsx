"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getBrowserClient } from "@/lib/browser-client";
import { formatDate } from "@/lib/format";
import type { Article } from "@/lib/types";

export default function AdminArticlesPage() {
  const [articles, setArticles] = useState<Article[] | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const supabase = getBrowserClient();
        const { data, error } = await supabase
          .from("articles")
          .select("*, category:categories(id, name, slug)")
          .order("updated_at", { ascending: false });
        if (cancelled) return;
        if (error) throw error;
        setArticles((data ?? []) as unknown as Article[]);
      } catch {
        /* ignore */
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  if (!articles) {
    return <div className="p-10 text-center text-muted-foreground">Loading…</div>;
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-12 md:px-6">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-3xl font-bold md:text-4xl">Articles</h1>
        <Link href="/admin/articles/new" className="rounded-full bg-blood px-4 py-2 text-sm font-semibold text-white hover:bg-blood-dark">
          + New article
        </Link>
      </div>
      <div className="mt-8 space-y-4">
        {articles.map((a) => (
          <div key={a.id} className="rounded-xl border border-border bg-card p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <Link href={`/blog/${a.slug}`} className="font-display text-lg font-semibold hover:text-blood">
                  {a.title}
                </Link>
                <p className="mt-1 text-sm text-muted-foreground">
                  {a.category?.name ?? "—"} · {formatDate(a.updated_at)} · {a.status}
                </p>
              </div>
              <div className="flex gap-2">
                <Link href={`/admin/articles/${a.id}/preview`} className="rounded-full border border-border px-3 py-1.5 text-sm font-medium hover:border-blood">
                  Preview
                </Link>
                <Link href={`/admin/articles/${a.id}/edit`} className="rounded-full border border-border px-3 py-1.5 text-sm font-medium hover:border-blood">
                  Edit
                </Link>
                <button
                  type="button"
                  className="rounded-full border border-border px-3 py-1.5 text-sm font-medium hover:border-blood"
                  onClick={async () => {
                    const next = a.status === "published" ? "draft" : "published";
                    const supabase = getBrowserClient();
                    const { error } = await supabase.from("articles").update({ status: next } as never).eq("id", a.id);
                    if (error) console.error(error);
                    setArticles((prev) => prev?.map((x) => (x.id === a.id ? { ...x, status: next } : x)) ?? prev);
                  }}
                >
                  {a.status === "published" ? "Unpublish" : "Publish"}
                </button>
                <button
                  type="button"
                  className="rounded-full border border-border px-3 py-1.5 text-sm font-medium text-blood hover:border-blood"
                  onClick={async () => {
                    if (!confirm(`Delete "${a.title}"?`)) return;
                    const supabase = getBrowserClient();
                    const { error } = await supabase.from("articles").delete().eq("id", a.id);
                    if (error) console.error(error);
                    setArticles((prev) => prev?.filter((x) => x.id !== a.id) ?? prev);
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
