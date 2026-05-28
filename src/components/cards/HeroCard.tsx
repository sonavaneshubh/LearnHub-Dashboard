"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { Flame } from "lucide-react"

export function HeroCard() {
  const [mounted, setMounted] = useState(false)
  const [time, setTime] = useState<Date | null>(null)

  useEffect(() => {
    setMounted(true)
    setTime(new Date())
    const interval = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <motion.div
      className="relative overflow-hidden rounded-2xl border border-zinc-800/50 bg-gradient-to-b from-zinc-900/80 to-zinc-900/40 p-6 backdrop-blur-xl"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
    >
      <div
        className="absolute -inset-1 opacity-20 blur-3xl bg-indigo-500/20"
        aria-hidden
      />

      <div className="relative z-10">
        <p className="text-xs font-medium uppercase tracking-widest text-zinc-500">
          {mounted && time
            ? time.toLocaleDateString("en-US", {
                weekday: "long",
                month: "long",
                day: "numeric",
              })
            : "—"}
        </p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-100">
          Welcome back, Shubham
        </h1>
        <p className="mt-1 text-sm text-zinc-400">
          {mounted && time
            ? time.toLocaleTimeString("en-US", {
                hour: "numeric",
                minute: "2-digit",
                hour12: true,
              })
            : "—"}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-zinc-500">
          Ready to continue your learning journey today?
        </p>

        <div className="mt-5 flex items-center gap-2">
          <motion.div
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <Flame size={18} className="text-amber-400" />
          </motion.div>
          <span className="text-sm font-medium text-zinc-300">
            12-day streak
          </span>
        </div>
      </div>
    </motion.div>
  )
}
