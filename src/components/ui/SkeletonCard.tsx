export function SkeletonCard() {
  return (
    <div className="animate-pulse rounded-2xl border border-zinc-800/50 bg-zinc-900/50 p-5">
      <div className="mb-3 h-10 w-10 rounded-xl bg-zinc-800" />
      <div className="mb-1 h-4 w-3/4 rounded bg-zinc-800" />
      <div className="mb-4 h-3 w-1/2 rounded bg-zinc-800" />
      <div className="mb-1.5 h-3 w-12 rounded bg-zinc-800" />
      <div className="h-1.5 w-full rounded-full bg-zinc-800" />
    </div>
  )
}
