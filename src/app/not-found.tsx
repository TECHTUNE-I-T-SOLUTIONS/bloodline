import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-24 text-center md:px-6">
      <p className="font-display text-6xl font-bold text-blood">404</p>
      <h1 className="mt-4 font-display text-3xl font-bold">Page not found</h1>
      <p className="mt-2 text-muted-foreground">The page you are looking for does not exist.</p>
      <Link href="/" className="mt-6 inline-block rounded-full bg-blood px-6 py-3 font-semibold text-white hover:bg-blood-dark">
        Back to home
      </Link>
    </main>
  );
}
