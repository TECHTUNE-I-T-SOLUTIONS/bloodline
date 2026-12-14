"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { getBrowserClient } from "@/lib/browser-client";
import { createArticle, updateArticle } from "@/lib/db";
import { uploadMediaFile } from "@/lib/storage";
import { slugify } from "@/lib/format";
import RichEditor from "@/components/RichEditor";
import type { Article, Category } from "@/lib/types";

interface ArticleFormProps {
  article?: Article;
}

export default function ArticleForm({ article }: ArticleFormProps) {
  const router = useRouter();
  const [title, setTitle] = useState(article?.title ?? "");
 const [slugTouched, setSlugTouched] = useState(!!article?.slug);
  const [slug, setSlug] = useState(article?.slug ?? "");
  const [excerpt, setExcerpt] = useState(article?.excerpt ?? "");
  const [content, setContent] = useState(article?.content ?? "");
  const [categoryId, setCategoryId] = useState<string>(article?.category_id ?? "");
  const [status, setStatus] = useState<"draft" | "published">(article?.status ?? "draft");
  const [categories, setCategories] = useState<Category[]>([]);
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const supabase = getBrowserClient();
        const { data } = await supabase.from("categories").select("*");
        setCategories((data ?? []) as Category[]);
      } catch {
        /* ignore */
      }
    })();
  }, []);

  useEffect(() => {
 if (!slugTouched && title) {
 setSlug(slugify(title));
 }
 }, [title, slugTouched]);

 const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSaving(true);
    try {
      const finalSlug = slugify(slug || title);
      const coverUrl = coverFile ? await uploadMediaFile(coverFile) : article?.cover_image ?? null;
      const supabase = getBrowserClient();
      const payload = {
        title,
        slug: finalSlug,
        excerpt,
        content,
        cover_image: coverUrl,
        category_id: categoryId || null,
        author_id: null,
        status,
        published_at: status === "published" ? new Date().toISOString() : null,
      };
      if (article) {
        await updateArticle(supabase, article.id, payload);
      } else {
        await createArticle(supabase, payload);
      }
      router.push("/admin/articles");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="mx-auto max-w-4xl px-4 py-12 md:px-6">
      <h1 className="font-display text-3xl font-bold md:text-4xl">{article ? "Edit article" : "New article"}</h1>
      <form onSubmit={submit} className="mt-8 space-y-5 rounded-xl border border-border bg-card p-6">
        <div>
          <label htmlFor="title" className="block text-sm font-medium">Title</label>
          <input id="title" required value={title} onChange={(e) => setTitle(e.target.value)} className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-blood" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="slug" className="block text-sm font-medium">Slug</label>
            <input id="slug" value={slug} onChange={(e) => { setSlug(e.target.value); setSlugTouched(true); }} className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-blood" />
          </div>
          <div>
            <label htmlFor="category" className="block text-sm font-medium">Category</label>
            <select id="category" value={categoryId} onChange={(e) => setCategoryId(e.target.value)} className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-blood">
              <option value="">General</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>
        </div>
        <div>
          <label htmlFor="excerpt" className="block text-sm font-medium">Excerpt</label>
          <textarea id="excerpt" rows={2} value={excerpt} onChange={(e) => setExcerpt(e.target.value)} className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-blood" />
        </div>
        <div>
          <label className="block text-sm font-medium">Content</label>
          <RichEditor value={content} onChange={setContent} placeholder="Write your article…" />
        </div>
        <div>
          <label htmlFor="cover" className="block text-sm font-medium">Cover image (optional)</label>
          <input id="cover" type="file" accept="image/*" onChange={(e) => setCoverFile(e.target.files?.[0] ?? null)} className="mt-1 block w-full text-sm text-muted-foreground" />
 {article?.cover_image && !coverFile && (
 <img src={article.cover_image} alt="Current cover" className="mt-2 h-32 w-full rounded-lg object-cover" />
 )}
        </div>
        <div>
          <label htmlFor="status" className="block text-sm font-medium">Status</label>
          <select id="status" value={status} onChange={(e) => setStatus(e.target.value as "draft" | "published")} className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-blood">
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </select>
        </div>
        {error && <p className="text-sm text-blood">{error}</p>}
        <div className="flex gap-3">
          <button type="submit" disabled={saving} className="rounded-full bg-blood px-5 py-2 text-sm font-semibold text-white hover:bg-blood-dark disabled:opacity-50">
            {saving ? "Saving…" : "Save article"}
          </button>
          <button type="button" onClick={() => router.push("/admin/articles")} className="rounded-full border border-border px-5 py-2 text-sm font-medium">
            Cancel
          </button>
        </div>
      </form>
    </main>
  );
}
