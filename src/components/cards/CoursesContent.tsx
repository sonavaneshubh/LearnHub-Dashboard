"use client"

import { useState, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Search, BookOpen } from "lucide-react"
import { CourseCard } from "./CourseCard"
import type { Course } from "@/types/course"

const categories = ["All", "Frontend", "AI", "Design", "Computer Science"]

export function CoursesContent({ courses }: { courses: Course[] }) {
  const [search, setSearch] = useState("")
  const [category, setCategory] = useState("All")

  const filtered = useMemo(() => {
    return courses.filter((c) => {
      const matchesSearch = c.title
        .toLowerCase()
        .includes(search.toLowerCase())
      const matchesCategory =
        category === "All" || c.category === category
      return matchesSearch && matchesCategory
    })
  }, [search, category, courses])

  return (
    <>
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative max-w-xs flex-1">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500"
          />
          <input
            type="text"
            placeholder="Search courses..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-white/[0.03] py-2 pl-9 pr-3 text-sm text-zinc-300 placeholder-zinc-600 outline-none transition-colors focus:border-white/20"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                category === cat
                  ? "bg-zinc-800 text-zinc-200"
                  : "text-zinc-500 hover:text-zinc-300"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center justify-center py-20"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03]">
            <BookOpen size={20} className="text-zinc-500" />
          </div>
          <p className="mt-4 text-sm font-medium text-zinc-400">
            No courses found
          </p>
          <p className="mt-1 text-xs text-zinc-600">
            Try adjusting your search or filter
          </p>
        </motion.div>
      ) : (
        <div className="mb-8">
          <h2 className="mb-4 text-sm font-medium text-zinc-300">
            All courses
          </h2>
          <motion.div
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
            initial="hidden"
            animate="visible"
            variants={{
              visible: { transition: { staggerChildren: 0.05 } },
            }}
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((course, i) => (
                <motion.div
                  key={course.id}
                  layout
                  variants={{
                    hidden: { opacity: 0, y: 16 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                >
                  <CourseCard course={course} index={i} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      )}

      {courses.length > 0 &&
        courses.some((c) => c.progress > 0 && c.progress < 100) && (
          <div>
            <h2 className="mb-4 text-sm font-medium text-zinc-300">
              Continue learning
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {courses
                .filter((c) => c.progress > 0 && c.progress < 100)
                .slice(0, 3)
                .map((course, i) => (
                  <CourseCard key={course.id} course={course} index={i} />
                ))}
            </div>
          </div>
        )}
    </>
  )
}
