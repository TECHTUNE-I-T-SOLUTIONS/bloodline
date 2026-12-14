"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
 { href: "/", label: "Home" },
 { href: "/blog", label: "Blog" },
 { href: "/about", label: "About" },
 { href: "/contact", label: "Contact" },
];

export default function Navbar() {
 const [open, setOpen] = useState(false);
 const [scrolled, setScrolled] = useState(false);

 useEffect(() => {
 const onScroll = () => setScrolled(window.scrollY > 8);
 window.addEventListener("scroll", onScroll, { passive: true });
 return () => window.removeEventListener("scroll", onScroll);
 }, []);

 return (
 <header className={cn("sticky top-0 z-50 border-b transition-colors", scrolled ? "bg-background/90 backdrop-blur border-border" : "bg-transparent border-transparent")}>
 <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6">
 <Link href="/" className="flex items-center gap-2" aria-label="BLOODLINE home">
 <Image src="/apple-touch-icon.png" alt="BLOODLINE logo" width={40} height={40} className="h-10 w-10" priority />
 </Link>
 <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
 {links.map((l) => (
 <Link key={l.href} href={l.href} className="text-sm font-medium text-muted-foreground transition-colors hover:text-blood">
 {l.label}
 </Link>
 ))}
 </nav>
 <button className="rounded-md p-2 text-foreground md:hidden" onClick={() => setOpen((v) => !v)} aria-label="Toggle menu" aria-expanded={open}>
 {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
 </button>
 </div>
 {open && (
 <nav className="border-t border-border bg-background px-4 pb-4 pt-2 md:hidden" aria-label="Mobile">
 {links.map((l) => (
 <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="block rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground">
 {l.label}
 </Link>
 ))}
 </nav>
 )}
 </header>
 );
}
