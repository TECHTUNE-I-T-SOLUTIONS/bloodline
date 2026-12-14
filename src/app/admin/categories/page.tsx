"use client";

import { useEffect, useState, type FormEvent } from "react";
import { getBrowserClient } from "@/lib/browser-client";
import { getCategories, upsertCategory, deleteCategory } from "@/lib/db";
import { slugify } from "@/lib/format";
import type { Category } from "@/lib/types";

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[] | null>(null);
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    try {
      const supabase = getBrowserClient();
      setCategories(await getCategories(supabase));
    } catch {
      /* ignore */
    }
  };

  useEffect(() => {
    load();
  }, []);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      const supabase = getBrowserClient();
      await upsertCategory(supabase, { id: undefined, name, slug: slug || slugify(name), description: description || null });
      setName("");
      setSlug("");
      setDescription("");
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed");
    }
  };

  return (
    <main className="mx-auto max-w-4xl px-4 py-12 md:px-6">
      <h1 className="font-display text-3xl font-bold md:text-4xl">Categories</h1>
      <form onSubmit={submit} className="mt-8 space-y-3 rounded-xl border border-border bg-card p-6">
        <div className="grid gap-3 sm:grid-cols-3">
          <div>
            <label className="block text-sm font-medium">Name</label>
            <input required value={name} onChange={(e) => setName(e.target.value)} className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-blood" />
          </div>
          <div>
            <label className="block text-sm font-medium">Slug</label>
            <input required value={slug} onChange={(e) => setSlug(e.target.value)} className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-blood" />
          </div>
          <div>
            <label className="block text-sm font-medium">Description</label>
            <input value={description} onChange={(e) => setDescription(e.target.value)} className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-blood" />
          </div>
        </div>
        {error && <p className="text-sm text-blood">{error}</p>}
        <button type="submit" className="rounded-full bg-blood px-4 py-2 text-sm font-semibold text-white hover:bg-blood-dark">
          Add category
        </button>
      </form>
      {categories && (
        <div className="mt-8 space-y-3">
          {categories.map((c) => (
            <div key={c.id} className="flex items-center justify-between rounded-xl border border-border bg-card p-4">
              <div>
                <p className="font-semibold">{c.name}</p>
                <p className="text-sm text-muted-foreground">{c.slug}{c.description ? ` — ${c.description}` : ""}</p>
              </div>
              <button type="button" className="rounded-full border border-border px-3 py-1.5 text-sm font-medium text-blood hover:border-blood" onClick={async () => {
                if (!confirm(`Delete category "${c.name}"?`)) return;
                try {
                  const supabase = getBrowserClient();
                  await deleteCategory(supabase, c.id);
                  await load();
                } catch { /* ignore */ }
              }}>
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
