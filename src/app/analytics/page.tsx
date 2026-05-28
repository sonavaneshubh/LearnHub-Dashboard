import { PageTransition } from "@/components/ui/PageTransition"
import { WeeklyChart } from "@/components/cards/WeeklyChart"
import { ContributionGraph } from "@/components/cards/ContributionGraph"

const stats = [
  { label: "Total hours", value: "142" },
  { label: "This week", value: "14" },
  { label: "Courses completed", value: "3" },
  { label: "Streak", value: "12 days" },
]

export default function AnalyticsPage() {
  return (
    <PageTransition>
      <div className="mx-auto max-w-6xl p-4 md:p-6">
        <div className="mb-8">
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-100">Analytics</h1>
          <p className="mt-1 text-sm text-zinc-500">Your learning activity overview</p>
        </div>

        <div className="mb-6 grid grid-cols-2 gap-3 md:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-zinc-800/50 bg-zinc-900/60 p-4"
            >
              <p className="text-2xl font-semibold text-zinc-100">{stat.value}</p>
              <p className="mt-0.5 text-xs font-medium text-zinc-500">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <WeeklyChart />
          <ContributionGraph />
        </div>
      </div>
    </PageTransition>
  )
}
