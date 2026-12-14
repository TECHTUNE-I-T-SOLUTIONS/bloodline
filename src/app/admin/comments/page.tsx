"use client";

import { useEffect, useState } from "react";
import { getBrowserClient } from "@/lib/browser-client";
import { getAllComments, deleteComment } from "@/lib/db";
import { formatDateTime } from "@/lib/format";
import type { Comment } from "@/lib/types";

export default function AdminCommentsPage() {
  const [comments, setComments] = useState<Comment[] | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const supabase = getBrowserClient();
        const data = await getAllComments(supabase);
        if (!cancelled) setComments(data);
      } catch {
        /* ignore */
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <main className="mx-auto max-w-4xl px-4 py-12 md:px-6">
      <h1 className="font-display text-3xl font-bold md:text-4xl">Comments</h1>
      {!comments && <p className="mt-6 text-muted-foreground">Loading…</p>}
      {comments && comments.length === 0 && <p className="mt-6 text-muted-foreground">No comments.</p>}
      <div className="mt-8 space-y-4">
        {comments?.map((c) => (
          <div key={c.id} className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold">{c.name}</p>
                <p className="text-sm text-muted-foreground">{formatDateTime(c.created_at)}</p>
              </div>
              <button type="button" className="rounded-full border border-border px-3 py-1.5 text-sm font-medium text-blood hover:border-blood" onClick={async () => {
                if (!confirm("Delete this comment?")) return;
                const supabase = getBrowserClient();
                await deleteComment(supabase, c.id);
                const data = await getAllComments(supabase);
                setComments(data);
              }}>
                Delete
              </button>
            </div>
            <p className="mt-2 text-sm">{c.body}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
