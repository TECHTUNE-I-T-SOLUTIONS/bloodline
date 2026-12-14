"use client";
import { use } from "react";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { getBrowserClient } from "@/lib/browser-client";
import ArticleRenderer from "@/components/ArticleRenderer";
import type { Article } from "@/lib/types";

export default function PreviewPage({ params }: { params: Promise<{ id: string }> }) {
 const { id } = use(params);
 const [article, setArticle] = useState<Article | null>(null);
 const [likes, setLikes] = useState(0);
 useEffect(() => {
 (async () => {
 const supabase = getBrowserClient();
 const { data } = await supabase.from("articles").select("*, categories(name)").eq("id", id).maybeSingle();
 setArticle(data as unknown as Article);
 const { count } = await supabase.from("likes").select("*", { count: "exact", head: true }).eq("article_id", id);
 setLikes(count ?? 0);
 })();
 }, [id]);
 if (!article) return <div className="p-10 text-center text-muted-foreground">Loading…</div>;
 return (
 <main className="mx-auto max-w-3xl px-4 py-12 md:px-6">
 <div className="mb-6 flex items-center justify-between">
 <Link href={`/admin/articles/${id}/edit`} className="text-sm text-muted-foreground hover:text-blood">← Back to edit</Link>
 <span className="rounded-full border border-border px-3 py-1 text-xs font-medium">{article.status}</span>
 </div>
 {article.cover_image && (
 <div className="relative mb-6 aspect-[16/9] overflow-hidden rounded-xl">
 <Image src={article.cover_image} alt={article.title} fill className="object-cover" />
 </div>
 )}
 <h1 className="font-display text-3xl font-bold md:text-4xl">{article.title}</h1>
 {article.excerpt && <p className="mt-3 text-lg text-muted-foreground">{article.excerpt}</p>}
 <div className="mt-4 flex items-center gap-4 text-sm text-muted-foreground">
 <span>♥ {likes} likes</span>
 </div>
 <div className="mt-8">
 <ArticleRenderer content={article.content} />
 </div>
 </main>
 );
}
