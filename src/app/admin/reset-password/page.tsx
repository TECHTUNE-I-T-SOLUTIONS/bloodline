"use client";
import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { getBrowserClient } from "@/lib/browser-client";

export default function ResetPasswordPage() {
 const router = useRouter();
 const [password, setPassword] = useState("");
 const [msg, setMsg] = useState<string | null>(null);
 const [err, setErr] = useState<string | null>(null);
 const submit = async (e: FormEvent) => {
 e.preventDefault();
 setErr(null); setMsg(null);
 const supabase = getBrowserClient();
 const { error } = await supabase.auth.updateUser({ password });
 if (error) setErr(error.message); else { setMsg("Password updated. Redirecting…"); setTimeout(() => router.push("/admin/login"), 1500); }
 };
 return (
 <main className="mx-auto max-w-md px-4 py-20 md:px-6">
 <h1 className="font-display text-3xl font-bold">Set new password</h1>
 <form onSubmit={submit} className="mt-8 space-y-4 rounded-xl border border-border bg-card p-6">
 <div>
 <label className="block text-sm font-medium">New password</label>
 <input type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-blood" />
 </div>
 {err && <p className="text-sm text-blood">{err}</p>}
 {msg && <p className="text-sm text-green-600">{msg}</p>}
 <button type="submit" className="w-full rounded-full bg-blood px-4 py-2 text-sm font-semibold text-white hover:bg-blood-dark">Update password</button>
 </form>
 </main>
 );
}
