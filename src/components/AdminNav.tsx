import Link from "next/link";

const links = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/articles", label: "Articles" },
  { href: "/admin/articles/new", label: "New article" },
  { href: "/admin/categories", label: "Categories" },
  { href: "/admin/comments", label: "Comments" },
];

export default function AdminNav() {
  return (
    <nav className="border-b border-border bg-muted/40">
      <div className="mx-auto flex max-w-6xl flex-wrap gap-2 px-4 py-3 md:px-6">
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className="rounded-full border px-4 py-1.5 text-sm font-medium transition-colors hover:border-blood hover:text-blood"
          >
            {l.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
