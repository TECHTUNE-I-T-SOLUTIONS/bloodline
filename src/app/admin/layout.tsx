"use client";

import { useEffect, useState, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { getBrowserClient } from "@/lib/browser-client";
import AdminSidebar from "@/components/AdminSidebar";

type AdminLayoutState = "loading" | "authed" | "denied";

export default function AdminLayout({ children }: { children: ReactNode }) {
 const router = useRouter();
 const pathname = usePathname();
 const [state, setState] = useState<AdminLayoutState>("loading");
 const [sidebarOpen, setSidebarOpen] = useState(false);
 const [isMobile, setIsMobile] = useState(false);
 const [collapsed, setCollapsed] = useState(false);
 const [mounted, setMounted] = useState(false);
 const [logoutOpen, setLogoutOpen] = useState(false);

 const isPublic = pathname === "/admin/login" || pathname === "/admin/signup" || pathname === "/admin/signup-success" || pathname === "/admin/forgot-password" || pathname === "/admin/reset-password";

 useEffect(() => {
 setMounted(true);
 const saved = localStorage.getItem("admin-sidebar-collapsed");
 if (saved !== null) setCollapsed(saved === "true");
 }, []);
 useEffect(() => {
 const check = () => setIsMobile(window.innerWidth < 768);
 check();
 window.addEventListener("resize", check);
 return () => window.removeEventListener("resize", check);
 }, []);
 useEffect(() => {
 if (mounted) localStorage.setItem("admin-sidebar-collapsed", collapsed.toString());
 }, [collapsed, mounted]);

 useEffect(() => {
 if (isPublic) return;
 let cancelled = false;
 (async () => {
 try {
 const supabase = getBrowserClient();
 const { data } = await supabase.auth.getSession();
 if (!data.session) { router.replace("/admin/login"); return; }
 const { data: profile } = await supabase.from("admin_profiles").select("id").eq("id", data.session.user.id).maybeSingle();
 if (cancelled) return;
 if (!profile) setState("denied"); else setState("authed");
 } catch { /* ignore */ }
 })();
 return () => { cancelled = true; };
 }, [router, isPublic]);

 if (isPublic) return <>{children}</>;
 if (!mounted || state === "loading") return <div className="flex min-h-screen items-center justify-center text-muted-foreground">Loading…</div>;
 if (state === "denied") return <div className="flex min-h-screen items-center justify-center">Access denied.</div>;

 const handleLogout = async () => {
 const s = getBrowserClient();
 await s.auth.signOut();
 setLogoutOpen(false);
 router.replace("/admin/login");
 };

 return (
 <div className="flex min-h-screen bg-muted/30">
 <AdminSidebar
 isMobile={isMobile}
 isOpen={sidebarOpen}
 onClose={() => setSidebarOpen(false)}
 collapsed={collapsed}
 onToggleCollapse={() => setCollapsed((v) => !v)}
 onLogout={() => setLogoutOpen(true)}
 />
 <div className="flex flex-1 flex-col min-w-0">
 <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-background/90 px-4 backdrop-blur md:px-6">
 <div className="flex items-center gap-3">
 {isMobile && (
 <button onClick={() => setSidebarOpen(true)} className="rounded-md p-2 text-muted-foreground hover:bg-muted" aria-label="Open sidebar">
 <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
 </button>
 )}
 <h1 className="font-display text-lg font-bold text-blood">BLOODLINE Admin</h1>
 </div>
 <button onClick={() => setLogoutOpen(true)} className="rounded-full border border-border px-4 py-1.5 text-sm font-medium hover:border-blood hover:text-blood">
 Sign out
 </button>
 </header>
 <main className="flex-1 overflow-auto p-4 md:p-6">{children}</main>
 </div>
 {logoutOpen && (
 <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40" onClick={() => setLogoutOpen(false)}>
 <div className="w-full max-w-sm rounded-xl border border-border bg-card p-6 shadow-xl" onClick={(e) => e.stopPropagation()}>
 <h2 className="font-display text-lg font-bold">Sign out?</h2>
 <p className="mt-2 text-sm text-muted-foreground">You will be returned to the login page.</p>
 <div className="mt-4 flex justify-end gap-2">
 <button onClick={() => setLogoutOpen(false)} className="rounded-full border border-border px-4 py-1.5 text-sm">Cancel</button>
 <button onClick={handleLogout} className="rounded-full bg-blood px-4 py-1.5 text-sm font-semibold text-white hover:bg-blood-dark">Sign out</button>
 </div>
 </div>
 </div>
 )}
 </div>
 );
}
