"use client"

import { usePathname } from "next/navigation"
import Link from "next/link"
import { motion } from "framer-motion"
import { LayoutDashboard, BookOpen, BarChart3, Settings } from "lucide-react"

const items = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
  { icon: BookOpen, label: "Courses", href: "/courses" },
  { icon: BarChart3, label: "Analytics", href: "/analytics" },
  { icon: Settings, label: "Settings", href: "/settings" },
]

export function MobileNav() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around border-t border-zinc-800/50 bg-zinc-950/90 px-2 py-2 backdrop-blur-lg md:hidden">
      {items.map(({ icon: Icon, label, href }) => {
        const active = pathname === href
        return (
          <Link
            key={href}
            href={href}
            className="relative flex flex-col items-center gap-0.5 rounded-lg px-3 py-1.5"
          >
            {active && (
              <motion.div
                layoutId="mobile-nav-active"
                className="absolute inset-0 rounded-lg bg-zinc-800/60"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative z-10">
              <Icon size={16} className={active ? "text-zinc-100" : "text-zinc-500"} />
            </span>
            <span
              className={`relative z-10 text-[10px] font-medium ${
                active ? "text-zinc-100" : "text-zinc-500"
              }`}
            >
              {label}
            </span>
          </Link>
        )
      })}
    </nav>
  )
}
