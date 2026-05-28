export default function Loading() {
  return (
    <div className="mx-auto max-w-6xl p-4 md:p-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
        <div className="animate-pulse rounded-2xl border border-zinc-800/50 bg-zinc-900/50 p-6 sm:col-span-2 md:col-span-3">
          <div className="mb-3 h-3 w-32 rounded bg-zinc-800" />
          <div className="mb-2 h-6 w-56 rounded bg-zinc-800" />
          <div className="h-4 w-40 rounded bg-zinc-800" />
          <div className="mt-5 h-4 w-20 rounded bg-zinc-800" />
        </div>

        <div className="animate-pulse rounded-2xl border border-zinc-800/50 bg-zinc-900/50 p-5">
          <div className="mb-4 h-4 w-16 rounded bg-zinc-800" />
          <div className="grid grid-cols-2 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i}>
                <div className="mb-1 h-5 w-10 rounded bg-zinc-800" />
                <div className="h-3 w-14 rounded bg-zinc-800" />
              </div>
            ))}
          </div>
        </div>

        {Array.from({ length: 2 }).map((_, i) => (
          <div
            key={i}
            className="animate-pulse rounded-2xl border border-zinc-800/50 bg-zinc-900/50 p-5"
          >
            <div className="mb-3 h-10 w-10 rounded-xl bg-zinc-800" />
            <div className="mb-1 h-4 w-3/4 rounded bg-zinc-800" />
            <div className="mb-4 h-3 w-1/2 rounded bg-zinc-800" />
            <div className="h-1.5 w-full rounded-full bg-zinc-800" />
          </div>
        ))}

        <div className="animate-pulse rounded-2xl border border-zinc-800/50 bg-zinc-900/50 p-5 sm:col-span-2">
          <div className="mb-4 h-4 w-16 rounded bg-zinc-800" />
          <div className="flex items-end gap-1.5" style={{ height: 80 }}>
            {Array.from({ length: 14 }).map((_, i) => (
              <div
                key={i}
                className="w-full rounded-sm bg-zinc-800"
                style={{
                  height: `${20 + ((i * 17) % 60)}%`,
                  minHeight: 4,
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
