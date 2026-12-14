"use client";

import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import { ensureAnonymousUser, getBrowserClient } from "@/lib/browser-client";
import { hasUserLiked } from "@/lib/db";
import { cn } from "@/lib/utils";

interface LikeButtonProps {
  articleId: string;
  initialCount: number;
}

export default function LikeButton({ articleId, initialCount }: LikeButtonProps) {
  const [liked, setLiked] = useState(false);
  const [count, setCount] = useState(initialCount);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const user = await ensureAnonymousUser();
        const supabase = getBrowserClient();
        const likedNow = await hasUserLiked(supabase, articleId, user.id);
        if (!cancelled) {
          setLiked(likedNow);
          setReady(true);
        }
      } catch {
        /* ignore */
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [articleId]);

  const toggle = async () => {
    try {
      await ensureAnonymousUser();
    } catch {
      return;
    }
    if (liked) return; // duplicate likes are prevented
    const supabase = getBrowserClient();
    const { data } = await supabase.auth.getSession();
    const user = data.session?.user;
    if (!user) return;
    const { error } = await supabase.from("likes").insert({ article_id: articleId, user_id: user.id } as any);
    if (error) {
      console.error(error);
      return;
    }
    setLiked(true);
    setCount((c) => c + 1);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      disabled={!ready}
      aria-pressed={liked}
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors",
        liked
          ? "border-blood bg-blood text-white"
          : "border-border bg-card text-muted-foreground hover:border-blood hover:text-blood"
      )}
    >
      <Heart className={cn("h-4 w-4", liked && "fill-current")} />
      {count}
      {liked ? " · Liked" : ""}
    </button>
  );
}
