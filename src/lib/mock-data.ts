import type { Course } from "@/types/course"

export const mockCourses: Course[] = [
  {
    id: "1",
    title: "Advanced React Patterns",
    progress: 72,
    icon_name: "Code2",
    description: "Deep dive into reusable React architectures",
    category: "Frontend",
    created_at: "2026-05-01T00:00:00Z",
  },
  {
    id: "2",
    title: "Machine Learning Basics",
    progress: 48,
    icon_name: "Brain",
    description: "Core ML algorithms and workflows",
    category: "AI",
    created_at: "2026-04-15T00:00:00Z",
  },
  {
    id: "3",
    title: "UI Motion Design",
    progress: 91,
    icon_name: "Sparkles",
    description: "Modern interface animation principles",
    category: "Design",
    created_at: "2026-05-10T00:00:00Z",
  },
  {
    id: "4",
    title: "Data Structures",
    progress: 64,
    icon_name: "Database",
    description: "Efficient algorithms and problem solving",
    category: "Computer Science",
    created_at: "2026-03-20T00:00:00Z",
  },
]
