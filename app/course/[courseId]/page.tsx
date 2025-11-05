"use client"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CourseDetailContent } from "@/components/course-detail-content"
import { CourseSidebar } from "@/components/course-sidebar"
import { CourseReviews } from "@/components/course-reviews"

export default function CourseDetailPage({ params }: { params: { courseId: string } }) {
  const courseId = Number.parseInt(params.courseId)

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 container mx-auto px-4 py-12">
          <div className="lg:col-span-2">
            <CourseDetailContent courseId={courseId} />
          </div>

          <div className="lg:col-span-1">
            <CourseSidebar courseId={courseId} />
          </div>
        </div>

        <CourseReviews courseId={courseId} />
      </main>
      <Footer />
    </div>
  )
}
