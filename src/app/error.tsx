"use client"

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {

  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 px-4">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-zinc-800 bg-zinc-900">
        <span className="text-lg font-semibold text-zinc-400">!</span>
      </div>
      <h2 className="text-lg font-medium text-zinc-300">
        Something went wrong
      </h2>
      <p className="max-w-sm text-center text-sm leading-relaxed text-zinc-500">
        {error.message || "An unexpected error occurred. Please try again."}
      </p>
      <button
        onClick={reset}
        className="mt-2 rounded-xl border border-zinc-800 bg-zinc-900 px-5 py-2.5 text-sm font-medium text-zinc-300 transition-all hover:border-zinc-700 hover:bg-zinc-800"
      >
        Try again
      </button>
    </div>
  )
}
