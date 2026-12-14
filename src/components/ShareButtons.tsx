"use client";

import { ExternalLink, Link2, Mail, Share2 } from "lucide-react";

interface ShareButtonsProps {
  title: string;
  url?: string;
}

export default function ShareButtons({ title, url }: ShareButtonsProps) {
  const currentUrl = typeof window !== "undefined" ? window.location.href : (url ?? "");
  const share = async () => {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title, url: currentUrl });
      } catch {
        /* user cancelled */
      }
    }
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(currentUrl);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <div className="flex items-center gap-2">
      <button type="button" onClick={share} aria-label="Share" className="rounded-full border border-border bg-card p-2 text-muted-foreground transition-colors hover:border-blood hover:text-blood">
        <Share2 className="h-4 w-4" />
      </button>
      <button type="button" onClick={copy} aria-label="Copy link" className="rounded-full border border-border bg-card p-2 text-muted-foreground transition-colors hover:border-blood hover:text-blood">
        <Link2 className="h-4 w-4" />
      </button>
      <a href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(currentUrl)}`} target="_blank" rel="noreferrer" aria-label="Share on X" className="rounded-full border border-border bg-card p-2 text-muted-foreground transition-colors hover:border-blood hover:text-blood">
        <ExternalLink className="h-4 w-4" />
      </a>
      <a href={`mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(currentUrl)}`} aria-label="Share by email" className="rounded-full border border-border bg-card p-2 text-muted-foreground transition-colors hover:border-blood hover:text-blood">
        <Mail className="h-4 w-4" />
      </a>
    </div>
  );
}
