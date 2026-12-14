import Link from "next/link";
import { getCategories, getPublishedArticles } from "@/lib/db";
import { createServerSupabaseClient } from "@/lib/supabase";
import ArticleCard from "@/components/ArticleCard";

export const metadata = {
  title: "Blog",
};

interface BlogPageProps {
  searchParams?: Promise<{ q?: string; category?: string; page?: string }>;
}

const PAGE_SIZE = 6;

export const dynamic = "force-dynamic";

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const params = (await searchParams) ?? {};
  const q = (params.q ?? "").trim();
  const categoryId = params.category ?? "";
  const page = Math.max(1, parseInt(params.page ?? "1", 10) || 1);

  const supabase = createServerSupabaseClient();
  const [categories, articles] = await Promise.all([
    getCategories(supabase),
    getPublishedArticles(supabase),
  ]);

  let filtered = articles;
  if (q) {
    const needle = q.toLowerCase();
    filtered = filtered.filter((a) =>
      [a.title, a.excerpt ?? "", a.content].join(" ").toLowerCase().includes(needle)
    );
  }
  if (categoryId) {
    filtered = filtered.filter((a) => a.category?.id === categoryId);
  }

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const visible = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const buildHref = (pageNum?: number) => {
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (categoryId) params.set("category", categoryId);
    if (pageNum && pageNum > 1) params.set("page", String(pageNum));
    const s = params.toString();
    return s ? `/blog?${s}` : "/blog";
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-12 md:px-6">
      <h1 className="font-display text-4xl font-bold md:text-5xl">Blog</h1>
      <p className="mt-2 text-muted-foreground">All published articles, search and filter.</p>

      <form action="/blog" method="get" className="mt-8 flex max-w-md gap-2">
        <input
          name="q"
          defaultValue={q}
          placeholder="Search articles…"
          className="w-full rounded-full border border-border bg-card px-4 py-2 text-sm outline-none focus:border-blood"
        />
        <button type="submit" className="rounded-full bg-blood px-4 py-2 text-sm font-semibold text-white hover:bg-blood-dark">
          Search
        </button>
      </form>

      <div className="mt-6 flex flex-wrap gap-2">
        <Link href="/blog" className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${!categoryId ? "border-blood bg-blood text-white" : "border-border bg-card text-muted-foreground hover:border-blood hover:text-blood"}`}>
          All
        </Link>
        {categories.map((c) => (
          <Link
            key={c.id}
            href={`/blog?category=${c.slug}`}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${categoryId === c.id ? "border-blood bg-blood text-white" : "border-border bg-card text-muted-foreground hover:border-blood hover:text-blood"}`}
          >
            {c.name}
          </Link>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="mt-12 text-muted-foreground">No articles found.</p>
      ) : (
        <>
          <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((a) => (
              <ArticleCard key={a.id} article={a} />
            ))}
          </div>
          {totalPages > 1 && (
            <nav className="mt-12 flex items-center justify-between" aria-label="Pagination">
              {currentPage > 1 ? (
                <Link href={buildHref(currentPage - 1)} className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium hover:border-blood">
                  ← Previous
                </Link>
              ) : (
                <span />
              )}
              <span className="text-sm text-muted-foreground">
                Page {currentPage} of {totalPages}
              </span>
              {currentPage < totalPages ? (
                <Link href={buildHref(currentPage + 1)} className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium hover:border-blood">
                  Next →
                </Link>
              ) : (
                <span />
              )}
            </nav>
          )}
        </>
      )}
    </main>
  );
}
