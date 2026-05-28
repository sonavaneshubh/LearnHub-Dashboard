"use client"

import { useEffect } from "react"
import { BookOpen } from "lucide-react"

export default function CoursesError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 px-4">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03]">
        <BookOpen size={20} className="text-zinc-500" />
      </div>
      <h2 className="text-lg font-medium text-zinc-300">
        Failed to load courses
      </h2>
      <p className="max-w-sm text-center text-sm leading-relaxed text-zinc-500">
        {error.message || "Something went wrong. Please try again."}
      </p>
      <button
        onClick={reset}
        className="mt-2 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-zinc-300 transition-all hover:border-white/20 hover:bg-white/[0.05]"
      >
        Try again
      </button>
    </div>
  )
}
