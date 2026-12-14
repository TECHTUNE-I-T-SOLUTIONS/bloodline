"use client";
import { usePathname } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function PublicChrome({ children }: { children: React.ReactNode }) {
 const pathname = usePathname();
 const isAdmin = pathname?.startsWith("/admin");
 return (
 <>
 {isAdmin ? null : <Navbar />}
 {children}
 {isAdmin ? null : <Footer />}
 </>
 );
}
