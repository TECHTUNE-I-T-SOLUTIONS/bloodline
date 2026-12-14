"use client";

import { useEffect, useRef, useState } from "react";
import { Bold, Italic, Underline, Heading1, Heading2, List, ListOrdered, Quote, Link as LinkIcon, Image as ImageIcon, Video, Music, Undo2 } from "lucide-react";
import { uploadMediaFile } from "@/lib/storage";

interface RichEditorProps {
  value: string;
  onChange: (html: string) => void;
  placeholder?: string;
}

export default function RichEditor({ value, onChange, placeholder }: RichEditorProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [uploading, setUploading] = useState(false);
  const initialized = useRef(false);

  useEffect(() => {
    if (!ref.current) return;
    if (!initialized.current) {
      ref.current.innerHTML = value || "";
      initialized.current = true;
    }
  }, [value]);

  const exec = (cmd: string, arg?: string) => {
    ref.current?.focus();
    document.execCommand(cmd, false, arg);
    sync();
  };

  const sync = () => {
    if (ref.current) onChange(ref.current.innerHTML);
  };

  const insertMedia = async (file: File, kind: "image" | "video" | "audio") => {
    setUploading(true);
    try {
      const url = await uploadMediaFile(file);
      ref.current?.focus();
      let html = "";
      if (kind === "image") html = `<img src="${url}" alt="${file.name}" />`;
      else if (kind === "video") html = `<video src="${url}" controls></video>`;
      else html = `<audio src="${url}" controls></audio>`;
      document.execCommand("insertHTML", false, html);
      sync();
    } catch {
      /* ignore */
    } finally {
      setUploading(false);
    }
  };

  const insertLink = () => {
    const url = prompt("Enter URL");
    if (url) exec("createLink", url);
  };

  const handleFile = (kind: "image" | "video" | "audio") => (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) insertMedia(file, kind);
    e.target.value = "";
  };

  return (
    <div className="rounded-xl border border-border bg-card">
      <div className="flex flex-wrap gap-1 border-b border-border p-2">
        <button type="button" onClick={() => exec("bold")} className="rounded p-2 hover:bg-muted" aria-label="Bold"><Bold className="h-4 w-4" /></button>
        <button type="button" onClick={() => exec("italic")} className="rounded p-2 hover:bg-muted" aria-label="Italic"><Italic className="h-4 w-4" /></button>
        <button type="button" onClick={() => exec("underline")} className="rounded p-2 hover:bg-muted" aria-label="Underline"><Underline className="h-4 w-4" /></button>
        <button type="button" onClick={() => exec("formatBlock", "h1")} className="rounded p-2 hover:bg-muted" aria-label="Heading 1"><Heading1 className="h-4 w-4" /></button>
        <button type="button" onClick={() => exec("formatBlock", "h2")} className="rounded p-2 hover:bg-muted" aria-label="Heading 2"><Heading2 className="h-4 w-4" /></button>
        <button type="button" onClick={() => exec("insertUnorderedList")} className="rounded p-2 hover:bg-muted" aria-label="Bullet list"><List className="h-4 w-4" /></button>
        <button type="button" onClick={() => exec("insertOrderedList")} className="rounded p-2 hover:bg-muted" aria-label="Numbered list"><ListOrdered className="h-4 w-4" /></button>
        <button type="button" onClick={() => exec("formatBlock", "blockquote")} className="rounded p-2 hover:bg-muted" aria-label="Quote"><Quote className="h-4 w-4" /></button>
        <button type="button" onClick={insertLink} className="rounded p-2 hover:bg-muted" aria-label="Link"><LinkIcon className="h-4 w-4" /></button>
        <label className="cursor-pointer rounded p-2 hover:bg-muted" aria-label="Image">
          <ImageIcon className="h-4 w-4" />
          <input type="file" accept="image/*" className="hidden" onChange={handleFile("image")} />
        </label>
        <label className="cursor-pointer rounded p-2 hover:bg-muted" aria-label="Video">
          <Video className="h-4 w-4" />
          <input type="file" accept="video/*" className="hidden" onChange={handleFile("video")} />
        </label>
        <label className="cursor-pointer rounded p-2 hover:bg-muted" aria-label="Audio">
          <Music className="h-4 w-4" />
          <input type="file" accept="audio/*" className="hidden" onChange={handleFile("audio")} />
        </label>
        <button type="button" onClick={() => exec("undo")} className="rounded p-2 hover:bg-muted" aria-label="Undo"><Undo2 className="h-4 w-4" /></button>
        {uploading && <span className="self-center text-xs text-muted-foreground">Uploading…</span>}
      </div>
      <div
        ref={ref}
        contentEditable
        suppressContentEditableWarning
        onInput={sync}
        className="min-h-[240px] px-4 py-3 text-sm outline-none"
        data-placeholder={placeholder}
      />
      <style jsx>{`
        [contenteditable]:empty:before {
          content: attr(data-placeholder);
          color: #9ca3af;
        }
      `}</style>
    </div>
  );
}
