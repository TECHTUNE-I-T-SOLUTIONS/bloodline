"use client";
import { Suspense, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { getBrowserClient } from "@/lib/browser-client";

function CallbackInner() {
 const router = useRouter();
 const params = useSearchParams();
 useEffect(() => {
 (async () => {
 const code = params.get("code");
 const next = params.get("next") ?? "/admin/signup-success";
 if (code) {
 const supabase = getBrowserClient();
 await supabase.auth.exchangeCodeForSession(code);
 }
 router.replace(next);
 })();
 }, [params, router]);
 return <div className="flex min-h-screen items-center justify-center text-muted-foreground">Confirming your account…</div>;
}

export default function AuthCallbackPage() {
 return (
 <Suspense fallback={<div className="flex min-h-screen items-center justify-center text-muted-foreground">Loading…</div>}>
 <CallbackInner />
 </Suspense>
 );
}
