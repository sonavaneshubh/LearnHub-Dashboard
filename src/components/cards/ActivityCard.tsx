"use client"

import { motion } from "framer-motion"

const bars = [35, 55, 28, 72, 48, 90, 65, 42, 80, 55, 30, 68, 50, 85]

const dayLabels = ["M", "T", "W", "T", "F", "S", "S"]

export function ActivityCard() {
  return (
    <motion.div
      className="rounded-2xl border border-zinc-800/50 bg-gradient-to-b from-zinc-900/80 to-zinc-900/40 p-5 backdrop-blur-xl"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 25, delay: 0.24 }}
    >
      <h3 className="mb-4 text-sm font-medium text-zinc-300">Activity</h3>

      <div className="flex items-end gap-1.5" style={{ height: 80 }}>
        {bars.map((height, i) => (
          <motion.div
            key={i}
            className="w-full rounded-sm bg-indigo-500/30 transition-colors hover:bg-indigo-500/50"
            initial={{ height: 0 }}
            animate={{ height: `${height}%` }}
            transition={{
              duration: 0.5,
              delay: 0.3 + i * 0.03,
              ease: "easeOut",
            }}
            style={{ minHeight: 4 }}
          />
        ))}
      </div>

      <div className="mt-3 flex justify-between">
        {dayLabels.map((day, i) => (
          <span key={i} className="text-[10px] font-medium text-zinc-600">
            {day}
          </span>
        ))}
      </div>
    </motion.div>
  )
}
