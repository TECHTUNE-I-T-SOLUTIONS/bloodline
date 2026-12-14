"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X, LayoutDashboard, FileText, PlusCircle, FolderOpen, MessageSquare, LogOut, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
 { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
 { href: "/admin/articles", label: "Articles", icon: FileText },
 { href: "/admin/articles/new", label: "New article", icon: PlusCircle },
 { href: "/admin/categories", label: "Categories", icon: FolderOpen },
 { href: "/admin/comments", label: "Comments", icon: MessageSquare },
];

interface Props {
 isMobile?: boolean;
 isOpen?: boolean;
 onClose?: () => void;
 collapsed?: boolean;
 onToggleCollapse?: () => void;
 onLogout?: () => void;
}

export default function AdminSidebar({ isMobile = false, isOpen = false, onClose, collapsed = false, onToggleCollapse, onLogout }: Props) {
 const pathname = usePathname();
 const [open, setOpen] = useState(isOpen);
 useEffect(() => { setOpen(isOpen); }, [isOpen]);

 const showLabels = !collapsed || isMobile;

 const nav = (
 <nav className="flex flex-1 flex-col gap-1 p-3">
 {links.map((l) => {
 const Icon = l.icon;
 const active = pathname === l.href || (l.href !== "/admin" && pathname.startsWith(l.href));
 return (
 <Link
 key={l.href}
 href={l.href}
 onClick={() => { setOpen(false); onClose?.(); }}
 title={collapsed && !isMobile ? l.label : undefined}
 className={cn(
 "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
 active ? "bg-blood text-white" : "text-muted-foreground hover:bg-muted hover:text-foreground"
 )}
 >
 <Icon className="h-4 w-4 shrink-0" />
 {showLabels && <span className="truncate">{l.label}</span>}
 </Link>
 );
 })}
 </nav>
 );

 return (
 <>
 {isMobile && open && <div className="fixed inset-0 z-40 bg-black/40 md:hidden" onClick={() => { setOpen(false); onClose?.(); }} />}
 <aside
 className={cn(
 "fixed left-0 top-0 z-50 flex h-screen flex-col border-r border-border bg-card transition-all duration-200 md:sticky md:top-0 md:h-screen",
 collapsed && !isMobile ? "w-16" : "w-64",
 isMobile ? (open ? "translate-x-0" : "-translate-x-full") : "translate-x-0"
 )}
 >
 <div className="flex h-16 shrink-0 items-center justify-between border-b border-border px-4">
 <div className="flex items-center gap-2">
 <Image src="/apple-touch-icon.png" alt="BLOODLINE" width={32} height={32} className="h-8 w-8 shrink-0" />
 {showLabels && <span className="font-display text-sm font-bold">BLOODLINE</span>}
 </div>
 {!isMobile && onToggleCollapse && (
 <button onClick={onToggleCollapse} className="rounded-md p-1 text-muted-foreground hover:bg-muted">
 {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
 </button>
 )}
 {isMobile && (
 <button onClick={() => { setOpen(false); onClose?.(); }} className="rounded-md p-1 text-muted-foreground hover:bg-muted">
 <X className="h-4 w-4" />
 </button>
 )}
 </div>
 {nav}
 <div className="border-t border-border p-3">
 <button
 onClick={onLogout}
 className={cn("flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground")}
 title={collapsed && !isMobile ? "Sign out" : undefined}
 >
 <LogOut className="h-4 w-4 shrink-0" />
 {showLabels && <span>Sign out</span>}
 </button>
 </div>
 </aside>
 </>
 );
}
