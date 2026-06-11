"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, TrendingUp, Cpu, Globe, Calendar, Bitcoin,
  List, Coins, Target, Newspaper, Bell, Bookmark, BookOpen, GraduationCap,
  ChevronLeft, ChevronRight,
} from "lucide-react";
import { cn, NAV_ITEMS } from "@/lib/utils";
import { useState } from "react";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  LayoutDashboard, TrendingUp, Cpu, Globe, Calendar, Bitcoin,
  List, Coins, Target, Newspaper, Bell, Bookmark, BookOpen, GraduationCap,
};

export function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside className={cn(
      "fixed left-0 top-0 z-40 h-screen border-r border-border bg-surface transition-all duration-300",
      collapsed ? "w-16" : "w-64"
    )}>
      <div className="flex h-16 items-center justify-between border-b border-border px-4">
        {!collapsed && (
          <div>
            <h1 className="text-lg font-semibold tracking-tight text-foreground">Market Mentor</h1>
            <p className="text-[10px] uppercase tracking-widest text-muted">Intelligence Dashboard</p>
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="rounded p-1 text-muted hover:bg-surface-elevated hover:text-foreground"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </button>
      </div>
      <nav className="flex flex-col gap-0.5 p-2 overflow-y-auto h-[calc(100vh-4rem)]">
        {NAV_ITEMS.map((item) => {
          const Icon = iconMap[item.icon];
          const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                active
                  ? "bg-accent/15 text-accent"
                  : "text-muted hover:bg-surface-elevated hover:text-foreground",
                "secondary" in item && item.secondary && !active && "opacity-60"
              )}
              title={item.label}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {!collapsed && <span className="truncate">{item.label}</span>}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
