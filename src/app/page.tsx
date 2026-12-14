import Link from "next/link";
import Image from "next/image";
import { getCategories, getPublishedArticles } from "@/lib/db";
import { createServerSupabaseClient } from "@/lib/supabase";
import ArticleCard from "@/components/ArticleCard";
import Reveal from "@/components/Reveal";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "Home",
};

export default async function HomePage() {
  const supabase = createServerSupabaseClient();
  const [categories, articles] = await Promise.all([
    getCategories(supabase),
    getPublishedArticles(supabase),
  ]);

  const featured = articles[0];
  const rest = articles.slice(1, 7);

  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="pointer-events-none absolute -top-32 -right-24 h-96 w-96 rounded-full bg-gold-soft/60 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -left-24 h-[28rem] w-[28rem] rounded-full bg-blood-soft/60 blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 md:grid-cols-2 md:px-6 md:py-28">
          <div>
            <span className="eyebrow">A relationship publication</span>
            <h1 className="font-display text-5xl font-bold leading-tight md:text-6xl lg:text-7xl">
              Love, in all its seasons.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              BLOODLINE is an editorial publication on love, dating, marriage,
              heartbreak and healing — written for every relationship status.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/blog"
                className="rounded-full bg-blood px-6 py-3 font-semibold text-white transition-colors hover:bg-blood-dark"
              >
                Read the blog
              </Link>
              <Link
                href="/about"
                className="rounded-full border border-border bg-card px-6 py-3 font-semibold transition-colors hover:border-blood"
              >
                About BLOODLINE
              </Link>
            </div>
          </div>
          <div className="relative mx-auto aspect-square w-full max-w-sm">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blood/10 to-gold/20 blur-2xl" />
            <Image
              src="/apple-touch-icon.png"
              alt="BLOODLINE"
              fill
              sizes="(max-width: 768px) 240px, 320px"
              className="object-contain drop-shadow-xl"
            />
          </div>
        </div>
      </section>

      {/* Category marquee */}
      {categories.length > 0 && (
        <section className="overflow-hidden border-b border-border bg-muted/40 py-4">
          <div className="flex animate-marquee gap-8 whitespace-nowrap px-4">
            {[...categories, ...categories].map((c, i) => (
              <Link
                key={i}
                href={`/blog?category=${c.slug}`}
                className="text-sm font-semibold uppercase tracking-widest text-muted-foreground transition-colors hover:text-blood"
              >
                {c.name}
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Featured */}
      {featured && (
        <section className="mx-auto max-w-6xl px-4 py-16 md:px-6">
          <Reveal>
            <span className="eyebrow">Featured story</span>
          </Reveal>
          <Reveal delay={80}>
            <Link href={`/blog/${featured.slug}`} className="group mt-4 grid gap-8 md:grid-cols-2">
              <div className="relative h-72 overflow-hidden rounded-xl border border-border bg-card md:h-96">
                {featured.cover_image ? (
                  <Image
                    src={featured.cover_image}
                    alt={featured.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-muted text-muted-foreground">
                    No cover
                  </div>
                )}
              </div>
              <div className="flex flex-col justify-center">
                <span className="text-xs font-semibold uppercase tracking-widest text-blood">
                  {featured.category?.name ?? "General"}
                </span>
                <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">
                  {featured.title}
                </h2>
                {featured.excerpt && (
                  <p className="mt-4 text-muted-foreground">{featured.excerpt}</p>
                )}
                <span className="mt-6 text-sm font-semibold text-blood group-hover:underline">
                  Read the story →
                </span>
              </div>
            </Link>
          </Reveal>
        </section>
      )}

      {/* Recent */}
      {rest.length > 0 && (
        <section className="border-t border-border bg-muted/40">
          <div className="mx-auto max-w-6xl px-4 py-16 md:px-6">
            <Reveal>
              <h2 className="font-display text-3xl font-bold md:text-4xl">Recent articles</h2>
            </Reveal>
            <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {rest.map((a) => (
                <ArticleCard key={a.id} article={a} />
              ))}
            </div>
            <div className="mt-10 text-center">
              <Link href="/blog" className="rounded-full border border-border bg-card px-6 py-3 font-semibold transition-colors hover:border-blood">
                View all articles
              </Link>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
