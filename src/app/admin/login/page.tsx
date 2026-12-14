"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { getBrowserClient } from "@/lib/browser-client";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      const supabase = getBrowserClient();
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error || !data.user) {
        setError(error?.message ?? "Sign-in failed");
        return;
      }
      // Ensure the signed-in user has an admin profile.
      const { data: profile } = await supabase
        .from("admin_profiles")
        .select("id")
        .eq("id", data.user.id)
        .maybeSingle();
      if (!profile) {
        await supabase.from("admin_profiles").insert({ id: data.user.id, email: data.user.email ?? email, role: "admin" } as any);
      }
      router.push("/admin");
    } catch {
      setError("Sign-in failed");
    }
  };

  return (
    <main className="mx-auto max-w-md px-4 py-20 md:px-6">
      <h1 className="font-display text-3xl font-bold">Admin sign in</h1>
      <p className="mt-2 text-muted-foreground">Restricted area. Sign in with the administrator account.</p>
      <form onSubmit={submit} className="mt-8 space-y-4 rounded-xl border border-border bg-card p-6">
        <div>
          <label htmlFor="email" className="block text-sm font-medium">Email</label>
          <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-blood" />
        </div>
        <div>
          <label htmlFor="password" className="block text-sm font-medium">Password</label>
          <input id="password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-blood" />
        </div>
        {error && <p className="text-sm text-blood">{error}</p>}
        <button type="submit" className="w-full rounded-full bg-blood px-4 py-2 text-sm font-semibold text-white hover:bg-blood-dark">
          Sign in
        </button>
      </form>
      <p className="mt-4 text-center text-sm text-muted-foreground">No account yet? <a href="/admin/signup" className="text-blood underline">Sign up</a></p>
    </main>
  );
}
