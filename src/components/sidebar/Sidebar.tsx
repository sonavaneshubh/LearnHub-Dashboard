"use client"

import Link from "next/link"
import { LayoutDashboard, BookOpen, BarChart3, Settings, LogOut, Menu } from "lucide-react"
import { SidebarItem } from "./SidebarItem"

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
  { icon: BookOpen, label: "Courses", href: "/courses" },
  { icon: BarChart3, label: "Analytics", href: "/analytics" },
]

const bottomItems = [
  { icon: Settings, label: "Settings", href: "/settings" },
]

export { navItems, bottomItems }

export function Sidebar({ collapsed, onToggle }: { collapsed?: boolean; onToggle?: () => void }) {
  return (
    <aside className="flex h-full flex-col border-r border-zinc-800/50 bg-zinc-950/50 backdrop-blur-sm">
      <div className="flex items-center justify-between border-b border-zinc-800/50 px-4 py-5">
        {!collapsed && (
          <Link href="/dashboard" className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-500/20">
              <div className="h-3 w-3 rounded-sm bg-indigo-400" />
            </div>
            <span className="text-sm font-semibold text-zinc-100">LearnHub</span>
          </Link>
        )}
        <div className={collapsed ? "mx-auto" : ""}>
          <button
            onClick={onToggle}
            className="flex h-7 w-7 items-center justify-center rounded-lg text-zinc-500 transition-colors hover:text-zinc-300"
          >
            <Menu size={16} />
          </button>
        </div>
      </div>

      <nav className="flex-1 space-y-1 px-2 py-4">
        {navItems.map((item) => (
          <SidebarItem key={item.href} {...item} collapsed={collapsed} />
        ))}
      </nav>

      <div className="border-t border-zinc-800/50 px-2 py-4">
        {bottomItems.map((item) => (
          <SidebarItem key={item.href} {...item} collapsed={collapsed} />
        ))}
        <button className="group relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-zinc-400 transition-colors hover:text-zinc-200">
          <span className="relative z-10 flex items-center gap-3">
            <LogOut size={18} />
            {!collapsed && <span>Sign out</span>}
          </span>
        </button>
      </div>
    </aside>
  )
}
