export const dynamic = 'force-dynamic'

import { PageTransition } from "@/components/ui/PageTransition"
import { CoursesContent } from "@/components/cards/CoursesContent"
import { getCourses } from "@/lib/fetch-courses"

export default async function CoursesPage() {
  const { courses } = await getCourses()

  return (
    <PageTransition>
      <div className="mx-auto max-w-6xl p-4 md:p-6">
        <div className="mb-8">
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-100">
            Courses
          </h1>
          <p className="mt-1 text-sm text-zinc-500">
            {courses?.length ?? 0} courses enrolled
          </p>
        </div>

        <CoursesContent courses={courses ?? []} />
      </div>
    </PageTransition>
  )
}
