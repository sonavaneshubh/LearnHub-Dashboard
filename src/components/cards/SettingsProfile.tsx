export function SettingsProfile() {
  return (
    <div className="rounded-2xl border border-zinc-800/50 bg-zinc-900/60 p-5">
      <h3 className="mb-4 text-sm font-medium text-zinc-300">Profile</h3>
      <div className="flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-500/20 text-sm font-semibold text-indigo-400">
          S
        </div>
        <div>
          <p className="text-sm font-medium text-zinc-200">Shubham</p>
          <p className="text-xs text-zinc-500">shubham@example.com</p>
        </div>
      </div>
    </div>
  )
}
