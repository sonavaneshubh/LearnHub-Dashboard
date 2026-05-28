"use client"

import { motion } from "framer-motion"
import * as LucideIcons from "lucide-react"
import type { Course } from "@/types/course"

function IconDisplay({ name, size, className }: { name: string; size?: number; className?: string }) {
  switch (name) {
    case "Code2":
      return <LucideIcons.Code2 size={size} className={className} />
    case "Brain":
      return <LucideIcons.Brain size={size} className={className} />
    case "Sparkles":
      return <LucideIcons.Sparkles size={size} className={className} />
    case "Database":
      return <LucideIcons.Database size={size} className={className} />
    default:
      return <LucideIcons.BookOpen size={size} className={className} />
  }
}

export function CourseCard({ course, index }: { course: Course; index: number }) {
  return (
    <motion.div
      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl transition-colors hover:border-white/20"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 25,
        delay: index * 0.08,
      }}
      whileHover={{ scale: 1.01, y: -2 }}
    >
      <div className="mb-3 flex items-start justify-between">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10">
          <IconDisplay name={course.icon_name} size={20} className="text-indigo-400" />
        </div>
        {course.category && (
          <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 text-[11px] font-medium text-zinc-400">
            {course.category}
          </span>
        )}
      </div>

      <h3 className="text-sm font-medium text-zinc-200">{course.title}</h3>

      {course.description && (
        <p className="mt-1 text-xs leading-relaxed text-zinc-500 line-clamp-2">
          {course.description}
        </p>
      )}

      <div className="mt-4">
        <div className="mb-1.5 flex items-center justify-between">
          <span className="text-[11px] font-medium text-zinc-500">Progress</span>
          <span className="text-xs font-medium tabular-nums text-zinc-400">
            {course.progress}%
          </span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
          <motion.div
            className="h-full rounded-full bg-indigo-500"
            initial={{ width: 0 }}
            animate={{ width: `${course.progress}%` }}
            transition={{
              duration: 0.8,
              ease: [0.25, 0.1, 0.25, 1],
              delay: 0.2 + index * 0.08,
            }}
          />
        </div>
      </div>
    </motion.div>
  )
}
