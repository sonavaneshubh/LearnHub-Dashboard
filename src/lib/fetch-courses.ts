import { createServerSupabase } from "@/lib/supabase/server"
import { mockCourses } from "@/lib/mock-data"
import type { Course } from "@/types/course"

export async function getCourses(): Promise<{ courses: Course[] | null; error: string | null }> {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!supabaseUrl || !supabaseKey || supabaseUrl === "https://your-project.supabase.co") {
    return { courses: mockCourses, error: null }
  }

  try {
    const supabase = await createServerSupabase()
    const { data, error } = await supabase
      .from("courses")
      .select("*")
      .order("created_at", { ascending: false })

    if (error) throw error

    if (!data || data.length === 0) {
      return { courses: mockCourses, error: null }
    }

    return { courses: data, error: null }
  } catch {
    return { courses: mockCourses, error: null }
  }
}
