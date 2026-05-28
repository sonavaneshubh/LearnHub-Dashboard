"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu } from "lucide-react"
import { Sidebar } from "@/components/sidebar/Sidebar"
import { MobileNav } from "@/components/ui/MobileNav"

export function SidebarLayout({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="flex h-full">
      {/* Desktop sidebar */}
      <motion.div
        className="hidden shrink-0 md:block"
        animate={{ width: collapsed ? 64 : 224 }}
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
      >
        <Sidebar
          collapsed={collapsed}
          onToggle={() => setCollapsed(!collapsed)}
        />
      </motion.div>

      {/* Mobile sidebar overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-black/60 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {mobileOpen && (
          <motion.aside
            className="fixed left-0 top-0 z-50 h-full md:hidden"
            initial={{ x: -224 }}
            animate={{ x: 0 }}
            exit={{ x: -224 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
          >
            <Sidebar onToggle={() => setMobileOpen(false)} />
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Mobile hamburger button */}
      {!mobileOpen && (
        <button
          onClick={() => setMobileOpen(true)}
          className="fixed left-3 top-3 z-30 flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-800/50 bg-zinc-950 text-zinc-400 transition-colors hover:text-zinc-200 md:hidden"
        >
          <Menu size={18} />
        </button>
      )}

      {/* Main content */}
      <main className="relative flex-1 overflow-y-auto pb-16 md:pb-0">
        {children}
      </main>

      <MobileNav />
    </div>
  )
}
