export default function CoursesLoading() {
  return (
    <div className="mx-auto max-w-6xl p-4 md:p-6">
      <div className="mb-8">
        <div className="mb-1 h-7 w-28 animate-pulse rounded bg-zinc-800" />
        <div className="mt-2 h-4 w-36 animate-pulse rounded bg-zinc-800" />
      </div>

      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="h-10 w-full max-w-xs animate-pulse rounded-xl bg-zinc-800" />
        <div className="flex gap-1.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-7 w-16 animate-pulse rounded-lg bg-zinc-800" />
          ))}
        </div>
      </div>

      <div className="mb-4 h-4 w-24 animate-pulse rounded bg-zinc-800" />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="animate-pulse rounded-2xl border border-white/10 bg-white/[0.03] p-5"
          >
            <div className="mb-3 h-10 w-10 rounded-xl bg-zinc-800" />
            <div className="mb-1 h-4 w-3/4 rounded bg-zinc-800" />
            <div className="mb-4 h-3 w-1/2 rounded bg-zinc-800" />
            <div className="mb-1.5 h-3 w-14 rounded bg-zinc-800" />
            <div className="h-1.5 w-full rounded-full bg-zinc-800" />
          </div>
        ))}
      </div>
    </div>
  )
}
