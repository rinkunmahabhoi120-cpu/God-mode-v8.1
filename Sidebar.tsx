"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Film,
  Sparkles,
  DollarSign,
  Wand2,
  Settings,
  Zap,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/dashboard/videos", label: "Videos", icon: Film },
  { href: "/dashboard/ideas", label: "AI Ideas", icon: Sparkles },
  { href: "/dashboard/revenue", label: "Revenue", icon: DollarSign },
  { href: "/dashboard/generate", label: "Generate", icon: Wand2 },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/dashboard" ? pathname === "/dashboard" : pathname.startsWith(href);

  const NavLinks = () => (
    <nav className="flex flex-1 flex-col gap-1 px-3">
      {NAV.map(({ href, label, icon: Icon }) => (
        <Link
          key={href}
          href={href}
          onClick={() => setOpen(false)}
          className={cn(
            "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all",
            isActive(href)
              ? "bg-violet-600/20 text-violet-300"
              : "text-zinc-400 hover:bg-white/5 hover:text-zinc-200"
          )}
        >
          <Icon className="h-4 w-4 flex-shrink-0" />
          {label}
        </Link>
      ))}
    </nav>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden w-56 flex-shrink-0 flex-col border-r border-white/5 bg-zinc-900/50 lg:flex">
        <div className="flex h-14 items-center gap-2.5 border-b border-white/5 px-5">
          <Zap className="h-5 w-5 text-violet-400" />
          <span className="text-sm font-bold tracking-tight text-white">GOD MODE v8</span>
        </div>
        <div className="flex flex-1 flex-col gap-6 py-4">
          <NavLinks />
        </div>
        <div className="border-t border-white/5 px-5 py-4">
          <p className="text-xs text-zinc-600">n8n · Vercel · Next.js</p>
        </div>
      </aside>

      {/* Mobile header */}
      <div className="fixed inset-x-0 top-0 z-50 flex h-14 items-center justify-between border-b border-white/5 bg-zinc-950/90 px-4 backdrop-blur lg:hidden">
        <div className="flex items-center gap-2">
          <Zap className="h-4 w-4 text-violet-400" />
          <span className="text-sm font-bold text-white">GOD MODE v8</span>
        </div>
        <button
          onClick={() => setOpen((v) => !v)}
          className="rounded-md p-2 text-zinc-400 hover:bg-white/10 hover:text-white"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <>
          <div
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
            onClick={() => setOpen(false)}
          />
          <aside className="fixed inset-y-0 left-0 z-50 flex w-56 flex-col border-r border-white/5 bg-zinc-900 lg:hidden">
            <div className="flex h-14 items-center gap-2.5 border-b border-white/5 px-5">
              <Zap className="h-5 w-5 text-violet-400" />
              <span className="text-sm font-bold text-white">GOD MODE v8</span>
            </div>
            <div className="flex flex-1 flex-col py-4">
              <NavLinks />
            </div>
          </aside>
        </>
      )}
    </>
  );
}
