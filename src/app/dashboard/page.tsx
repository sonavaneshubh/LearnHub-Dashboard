export const dynamic = 'force-dynamic'

import { PageTransition } from "@/components/ui/PageTransition"
import { HeroCard } from "@/components/cards/HeroCard"
import { CourseCard } from "@/components/cards/CourseCard"
import { ActivityCard } from "@/components/cards/ActivityCard"
import { StatsCard } from "@/components/cards/StatsCard"
import { getCourses } from "@/lib/fetch-courses"

export default async function DashboardPage() {
  const { courses } = await getCourses()
  const topCourses = courses?.slice(0, 4) ?? []

  return (
    <PageTransition>
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 p-4 sm:grid-cols-2 md:grid-cols-4 md:p-6">
        <div className="sm:col-span-2 md:col-span-3">
          <HeroCard />
        </div>

        <StatsCard />

        {topCourses[0] && <CourseCard course={topCourses[0]} index={0} />}
        {topCourses[1] && <CourseCard course={topCourses[1]} index={1} />}

        <div className="sm:col-span-2">
          <ActivityCard />
        </div>

        {topCourses[2] && <CourseCard course={topCourses[2]} index={2} />}
        {topCourses[3] && <CourseCard course={topCourses[3]} index={3} />}

        <div className="rounded-2xl border border-zinc-800/50 bg-gradient-to-b from-zinc-900/80 to-zinc-900/40 p-5 backdrop-blur-xl sm:col-span-2">
          <h3 className="text-sm font-medium text-zinc-300">Daily tip</h3>
          <p className="mt-2 text-xs leading-relaxed text-zinc-500">
            Consistency is key. Try to study at least 30 minutes every day to
            build a lasting habit.
          </p>
        </div>
      </div>
    </PageTransition>
  )
}
