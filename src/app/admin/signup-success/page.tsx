"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

export default function SignupSuccessPage() {
 const [ready, setReady] = useState(false);
 useEffect(() => {
 const t = setTimeout(() => setReady(true), 1800);
 return () => clearTimeout(t);
 }, []);

 return (
 <main className="flex min-h-[70vh] items-center justify-center px-4 py-16">
 <div className="w-full max-w-md text-center">
 <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-blood/10">
 <CheckCircle2 className="h-12 w-12 text-blood animate-pulse" />
 </div>
 <h1 className="font-display text-3xl font-bold md:text-4xl">You're almost in!</h1>
 <p className="mt-3 text-muted-foreground">
 Your admin account has been created. Check your inbox for the confirmation email, then sign in to continue.
 </p>
 {ready && (
 <Link
 href="/admin/login"
 className="mt-8 inline-block rounded-full bg-blood px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blood-dark"
 >
 Proceed to sign in
 </Link>
 )}
 {!ready && <p className="mt-8 text-sm text-muted-foreground">Preparing your sign-in…</p>}
 </div>
 </main>
 );
}
