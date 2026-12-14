"use client";

import { useEffect, useState } from "react";
import { getBrowserClient } from "@/lib/browser-client";

interface Stat {
 total: number;
 published: number;
 drafts: number;
 likes: number;
 comments: number;
 recentComments: { id: string; name: string; body: string; created_at: string }[];
 recentArticles: { id: string; title: string; status: string; created_at: string }[];
}

export default function AdminDashboard() {
 const [stats, setStats] = useState<Stat | null>(null);

 useEffect(() => {
 let cancelled = false;
 (async () => {
 try {
 const supabase = getBrowserClient();
 const [totalRes, publishedRes, draftsRes, likesRes, commentsRes, recentRes, articlesRes] = await Promise.all([
 supabase.from("articles").select("id", { count: "exact", head: true }),
 supabase.from("articles").select("id", { count: "exact", head: true }).eq("status", "published"),
 supabase.from("articles").select("id", { count: "exact", head: true }).eq("status", "draft"),
 supabase.from("likes").select("id", { count: "exact", head: true }),
 supabase.from("comments").select("id", { count: "exact", head: true }),
 supabase.from("comments").select("id, name, body, created_at").order("created_at", { ascending: false }).limit(5),
 supabase.from("articles").select("id, title, status, created_at").order("created_at", { ascending: false }).limit(5),
 ]);
 if (cancelled) return;
 setStats({
 total: totalRes.count ?? 0,
 published: publishedRes.count ?? 0,
 drafts: draftsRes.count ?? 0,
 likes: likesRes.count ?? 0,
 comments: commentsRes.count ?? 0,
 recentComments: (recentRes.data ?? []) as Stat["recentComments"],
 recentArticles: (articlesRes.data ?? []) as Stat["recentArticles"],
 });
 } catch { /* ignore */ }
 })();
 return () => { cancelled = true; };
 }, []);

 if (!stats) return <div className="p-10 text-center text-muted-foreground">Loading…</div>;

 return (
 <main className="mx-auto max-w-6xl px-4 py-12 md:px-6">
 <h1 className="font-display text-3xl font-bold md:text-4xl">Dashboard</h1>
 <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
 {[
 { label: "Total articles", value: stats.total },
 { label: "Published", value: stats.published },
 { label: "Drafts", value: stats.drafts },
 { label: "Likes", value: stats.likes },
 { label: "Comments", value: stats.comments },
 ].map((s) => (
 <div key={s.label} className="rounded-xl border border-border bg-card p-5">
 <p className="text-3xl font-bold text-blood">{s.value}</p>
 <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
 </div>
 ))}
 </div>

 <div className="mt-10 grid gap-6 md:grid-cols-2">
 <div className="rounded-xl border border-border bg-card p-6">
 <h2 className="font-display text-xl font-bold">Recent comments</h2>
 {stats.recentComments.length === 0 ? (
 <p className="mt-2 text-sm text-muted-foreground">No comments yet.</p>
 ) : (
 <ul className="mt-4 space-y-3">
 {stats.recentComments.map((c) => (
 <li key={c.id} className="rounded-lg border border-border p-3 text-sm">
 <p className="font-semibold">{c.name}</p>
 <p className="text-muted-foreground">{c.body}</p>
 </li>
 ))}
 </ul>
 )}
 </div>
 <div className="rounded-xl border border-border bg-card p-6">
 <h2 className="font-display text-xl font-bold">Recent articles</h2>
 {stats.recentArticles.length === 0 ? (
 <p className="mt-2 text-sm text-muted-foreground">No articles yet.</p>
 ) : (
 <ul className="mt-4 space-y-2">
 {stats.recentArticles.map((a) => (
 <li key={a.id} className="flex items-center justify-between rounded-lg border border-border p-3 text-sm">
 <span className="font-medium">{a.title}</span>
 <span className="text-xs text-muted-foreground">{a.status}</span>
 </li>
 ))}
 </ul>
 )}
 </div>
 </div>
 </main>
 );
}
