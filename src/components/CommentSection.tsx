"use client";

import { useState, type FormEvent } from "react";
import { MessageCircle } from "lucide-react";
import { ensureAnonymousUser, getBrowserClient } from "@/lib/browser-client";
import type { Comment } from "@/lib/types";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";

interface CommentSectionProps {
  articleId: string;
  initialComments: Comment[];
}

export default function CommentSection({ articleId, initialComments }: CommentSectionProps) {
  const [comments, setComments] = useState<Comment[]>(initialComments);
  const [name, setName] = useState("");
  const [body, setBody] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [posting, setPosting] = useState(false);


  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!body.trim()) return;
    setPosting(true);
    setError(null);
    try {
      const user = await ensureAnonymousUser();
      const supabase = getBrowserClient();
      const { data, error } = await supabase
        .from("comments")
        .insert({ article_id: articleId, user_id: user.id, name: name.trim() || "Anonymous", body: body.trim() } as any)
        .select("*")
        .single();
      if (error) throw error;
      setComments((prev) => [data as Comment, ...prev]);
      setBody("");
    } catch (err) {
      setError("Could not post your comment. Please try again.");
    } finally {
      setPosting(false);
    }
  };

  return (
    <section aria-label="Comments" className="mt-12">
      <h3 className="flex items-center gap-2 font-display text-2xl font-semibold">
        <MessageCircle className="h-6 w-6 text-blood" />
        Comments ({comments.length})
      </h3>

      <form onSubmit={submit} className="mt-6 rounded-xl border border-border bg-card p-5">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name (optional)"
          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-blood focus:ring-2 focus:ring-blood/20"
        />
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Share your thoughts…"
          rows={3}
          required
          className="mt-3 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-blood focus:ring-2 focus:ring-blood/20"
        />
        {error && <p className="mt-2 text-sm text-blood">{error}</p>}
        <button type="submit" disabled={posting} className="mt-3 rounded-full bg-blood px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-blood-dark disabled:opacity-50">
          {posting ? "Posting…" : "Post comment"}
        </button>
      </form>

      <ul className="mt-8 space-y-6">
        {comments.map((c) => (
          <li key={c.id} className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blood-soft font-display text-sm font-bold text-blood">
                {(c.name || "A").trim().charAt(0).toUpperCase()}
              </div>
              <div>
                <p className="text-sm font-semibold">{c.name || "Anonymous"}</p>
                <p className="text-xs text-muted-foreground">{formatDate(c.created_at)}</p>
              </div>
            </div>
            <p className="mt-3 text-sm">{c.body}</p>
          </li>
        ))}
        {comments.length === 0 && <p className="text-sm text-muted-foreground">No comments yet. Be the first to share.</p>}
      </ul>
    </section>
  );
}
