"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { getBrowserClient } from "@/lib/browser-client";

export default function AdminSignupPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setMessage(null);
    try {
      const supabase = getBrowserClient();
      const redirectTo = `${window.location.origin}/auth/callback?next=/admin/signup-success`;
 const { data, error } = await supabase.auth.signUp({ email, password, options: { emailRedirectTo: redirectTo } });
      if (error) {
        setError(error.message);
        return;
      }
      if (data.user) {
        await supabase.from("admin_profiles").insert({ id: data.user.id, email, role: "admin" } as any);
      }
      setMessage("Account created. Check your email to confirm, then sign in.");
      router.push("/admin/signup-success");
    } catch {
      setError("Sign-up failed");
    }
  };

  return (
    <main className="mx-auto max-w-md px-4 py-20 md:px-6">
      <h1 className="font-display text-3xl font-bold">Admin sign up</h1>
      <p className="mt-2 text-muted-foreground">Create the super-admin account (remove this page after onboarding).</p>
      <form onSubmit={submit} className="mt-8 space-y-4 rounded-xl border border-border bg-card p-6">
        <div>
          <label htmlFor="email" className="block text-sm font-medium">Email</label>
          <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-blood" />
        </div>
        <div>
          <label htmlFor="password" className="block text-sm font-medium">Password</label>
          <input id="password" type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-blood" />
        </div>
        {error && <p className="text-sm text-blood">{error}</p>}
        {message && <p className="text-sm text-green-600">{message}</p>}
        <button type="submit" className="w-full rounded-full bg-blood px-4 py-2 text-sm font-semibold text-white hover:bg-blood-dark">
          Create account
        </button>
        <p className="text-center text-sm text-muted-foreground">
          Already have an account? <a href="/admin/login" className="text-blood underline">Sign in</a>
        </p>
      </form>
    </main>
  );
}
