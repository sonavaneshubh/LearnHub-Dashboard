"use client"

import { motion } from "framer-motion"

const stats = [
  { label: "Learning hours", value: "142" },
  { label: "Courses done", value: "4" },
  { label: "Weekly focus", value: "14h" },
  { label: "Day streak", value: "12" },
]

export function StatsCard() {
  return (
    <motion.div
      className="rounded-2xl border border-zinc-800/50 bg-gradient-to-b from-zinc-900/80 to-zinc-900/40 p-5 backdrop-blur-xl"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 25, delay: 0.32 }}
    >
      <h3 className="mb-4 text-sm font-medium text-zinc-300">Overview</h3>

      <div className="grid grid-cols-2 gap-4">
        {stats.map((stat) => (
          <div key={stat.label}>
            <p className="text-xl font-semibold text-zinc-100">{stat.value}</p>
            <p className="mt-0.5 text-xs font-medium text-zinc-500">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </motion.div>
  )
}
