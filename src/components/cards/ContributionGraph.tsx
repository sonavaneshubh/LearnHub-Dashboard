"use client"

import { motion } from "framer-motion"

// 12 weeks x 7 days of mock contribution data
const weeks = Array.from({ length: 12 }, () =>
  Array.from({ length: 7 }, () => Math.floor(Math.random() * 5))
)

const intensityClass = (value: number) => {
  if (value === 0) return "bg-zinc-800/40"
  if (value <= 1) return "bg-indigo-900/40"
  if (value <= 2) return "bg-indigo-700/50"
  if (value <= 3) return "bg-indigo-500/60"
  return "bg-indigo-400/70"
}

const dayLabels = ["Mon", "Wed", "Fri"]

export function ContributionGraph() {
  return (
    <div className="rounded-2xl border border-zinc-800/50 bg-zinc-900/60 p-5">
      <h3 className="mb-5 text-sm font-medium text-zinc-300">Contributions</h3>
      <div className="flex gap-1">
        <div className="flex flex-col justify-around pr-2">
          {dayLabels.map((day) => (
            <span key={day} className="text-[10px] font-medium text-zinc-600">
              {day}
            </span>
          ))}
        </div>
        <div className="flex gap-1">
          {weeks.map((week, wi) => (
            <motion.div
              key={wi}
              className="flex flex-col gap-1"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: wi * 0.03, duration: 0.3 }}
            >
              {week.map((day, di) => (
                <div
                  key={di}
                  className={`h-3 w-3 rounded-sm ${intensityClass(day)}`}
                />
              ))}
            </motion.div>
          ))}
        </div>
      </div>
      <div className="mt-3 flex items-center gap-2 text-[10px] text-zinc-600">
        <span>Less</span>
        <div className="h-2.5 w-2.5 rounded-sm bg-zinc-800/40" />
        <div className="h-2.5 w-2.5 rounded-sm bg-indigo-900/40" />
        <div className="h-2.5 w-2.5 rounded-sm bg-indigo-700/50" />
        <div className="h-2.5 w-2.5 rounded-sm bg-indigo-500/60" />
        <div className="h-2.5 w-2.5 rounded-sm bg-indigo-400/70" />
        <span>More</span>
      </div>
    </div>
  )
}
