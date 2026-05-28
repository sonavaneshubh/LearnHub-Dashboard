"use client"

import { motion } from "framer-motion"

const days = [
  { label: "Mon", hours: 2.5 },
  { label: "Tue", hours: 3 },
  { label: "Wed", hours: 1.5 },
  { label: "Thu", hours: 4 },
  { label: "Fri", hours: 2 },
  { label: "Sat", hours: 0.5 },
  { label: "Sun", hours: 1 },
]

const maxHours = Math.max(...days.map((d) => d.hours))

export function WeeklyChart() {
  return (
    <div className="rounded-2xl border border-zinc-800/50 bg-zinc-900/60 p-5">
      <h3 className="mb-5 text-sm font-medium text-zinc-300">Weekly study time</h3>
      <div className="flex items-end gap-3">
        {days.map((day, i) => (
          <div key={day.label} className="flex flex-1 flex-col items-center gap-2">
            <motion.div
              className="w-full rounded-lg bg-indigo-500/20"
              initial={{ height: 0 }}
              animate={{ height: `${(day.hours / maxHours) * 120}px` }}
              transition={{
                duration: 0.6,
                delay: 0.1 + i * 0.05,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              style={{ minHeight: 8 }}
            />
            <span className="text-[11px] font-medium text-zinc-500">{day.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
