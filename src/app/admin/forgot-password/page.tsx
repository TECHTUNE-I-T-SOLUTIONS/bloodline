"use client";
import { useState, type FormEvent } from "react";
import { getBrowserClient } from "@/lib/browser-client";

export default function ForgotPasswordPage() {
 const [email, setEmail] = useState("");
 const [msg, setMsg] = useState<string | null>(null);
 const [err, setErr] = useState<string | null>(null);
 const submit = async (e: FormEvent) => {
 e.preventDefault();
 setErr(null); setMsg(null);
 const supabase = getBrowserClient();
 const { error } = await supabase.auth.resetPasswordForEmail(email, {
 redirectTo: `${window.location.origin}/admin/reset-password`,
 });
 if (error) setErr(error.message); else setMsg("Check your email for a reset link.");
 };
 return (
 <main className="mx-auto max-w-md px-4 py-20 md:px-6">
 <h1 className="font-display text-3xl font-bold">Reset password</h1>
 <p className="mt-2 text-muted-foreground">Enter your admin email to receive a reset link.</p>
 <form onSubmit={submit} className="mt-8 space-y-4 rounded-xl border border-border bg-card p-6">
 <div>
 <label className="block text-sm font-medium">Email</label>
 <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-blood" />
 </div>
 {err && <p className="text-sm text-blood">{err}</p>}
 {msg && <p className="text-sm text-green-600">{msg}</p>}
 <button type="submit" className="w-full rounded-full bg-blood px-4 py-2 text-sm font-semibold text-white hover:bg-blood-dark">Send reset link</button>
 <p className="text-center text-sm text-muted-foreground"><a href="/admin/login" className="text-blood underline">Back to sign in</a></p>
 </form>
 </main>
 );
}
