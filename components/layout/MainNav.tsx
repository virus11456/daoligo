"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, BookOpen, RefreshCw, Users, User, ShoppingBag } from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { href: "/dashboard", label: "道場", icon: Home },
  { href: "/learn/bu", label: "修煉", icon: BookOpen },
  { href: "/review", label: "溫故", icon: RefreshCw },
  { href: "/community", label: "道友", icon: Users },
  { href: "/shop", label: "仙鋪", icon: ShoppingBag },
  { href: "/profile", label: "丹爐", icon: User },
];

export function MainNav() {
  const pathname = usePathname();

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden md:flex fixed top-0 left-0 h-screen w-64 flex-col border-r border-[var(--border)] bg-[var(--card)]">
        <Link href="/dashboard" className="px-6 py-6 border-b border-[var(--border)]">
          <div className="font-serif font-black text-2xl">修真問道</div>
          <div className="text-xs tracking-[0.3em] text-gold-500 mt-0.5">
            XIUZHEN
          </div>
        </Link>
        <nav className="flex-1 p-4 space-y-1">
          {items.map((item) => {
            const active = pathname === item.href || pathname.startsWith(item.href + "/");
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 h-11 rounded-lg font-medium transition-colors",
                  active
                    ? "bg-gold-500/15 text-gold-700 dark:text-gold-400"
                    : "hover:bg-ink-100 dark:hover:bg-ink-600 text-ink-600 dark:text-paper-200",
                )}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
        <div className="p-4 text-[10px] text-ink-400 border-t border-[var(--border)]">
          道阻且長，修真問道<br />v0.1.0 · MVP
        </div>
      </aside>

      {/* Mobile bottom nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-20 bg-[var(--card)] border-t border-[var(--border)]">
        <div className="grid grid-cols-6">
          {items.map((item) => {
            const active = pathname === item.href || pathname.startsWith(item.href + "/");
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex flex-col items-center gap-0.5 py-2 text-[10px]",
                  active ? "text-gold-500" : "text-ink-400",
                )}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
