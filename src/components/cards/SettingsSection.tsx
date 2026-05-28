"use client"

import { useState } from "react"

interface SettingsSectionProps {
  title: string
  items: { label: string; enabled: boolean }[]
}

export function SettingsSection({ title, items }: SettingsSectionProps) {
  const [toggles, setToggles] = useState(items.map((i) => i.enabled))

  return (
    <div className="rounded-2xl border border-zinc-800/50 bg-zinc-900/60 p-5">
      <h3 className="mb-4 text-sm font-medium text-zinc-300">{title}</h3>
      <div className="space-y-3">
        {items.map((item, i) => (
          <div key={item.label} className="flex items-center justify-between">
            <span className="text-sm text-zinc-400">{item.label}</span>
            <button
              onClick={() => {
                const next = [...toggles]
                next[i] = !next[i]
                setToggles(next)
              }}
              className={`relative h-5 w-9 rounded-full transition-colors ${
                toggles[i] ? "bg-indigo-500" : "bg-zinc-700"
              }`}
            >
              <span
                className={`absolute left-0.5 top-0.5 h-4 w-4 rounded-full bg-white transition-transform ${
                  toggles[i] ? "translate-x-4" : "translate-x-0"
                }`}
              />
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
