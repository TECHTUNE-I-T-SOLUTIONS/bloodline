import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-muted/50">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-2 md:px-6">
        <div>
          <div className="flex items-center gap-2">
            <Image src="/apple-touch-icon.png" alt="BLOODLINE logo" width={40} height={40} className="h-10 w-10" />
          </div>
          <p className="mt-4 max-w-sm text-sm text-muted-foreground">
            A relationship blog about love, dating, marriage, heartbreak, healing and everything in between.
          </p>
        </div>
        <div>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-widest text-foreground">Explore</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link href="/" className="hover:text-blood">Home</Link></li>
            <li><Link href="/blog" className="hover:text-blood">Blog</Link></li>
            <li><Link href="/about" className="hover:text-blood">About</Link></li>
            <li><Link href="/contact" className="hover:text-blood">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-widest text-foreground">Legal</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link href="/privacy" className="hover:text-blood">Privacy Policy</Link></li>
            <li><Link href="/contact" className="hover:text-blood">Contact</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border py-6 text-center text-xs text-muted-foreground">
        <p>© {new Date().getFullYear()} BLOODLINE. All rights reserved.</p>
      </div>
    </footer>
  );
}
