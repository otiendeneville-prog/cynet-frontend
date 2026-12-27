import { Link } from "@tanstack/react-router";
import { ArrowRightCircle } from "lucide-react";
import { CourseCard } from "./CourseCard";
import { CardGridSkeleton } from "./Loaders";
import { useCourses } from "@/hooks/use-courses";

function FeaturedCourses() {
  const courses = useCourses({ page: 1 });

  return (
    <section
      className="max-w-7xl mx-auto px-5 lg:px-8 pb-16 lg:pb-24"
      aria-busy={courses.isPending}
    >
      <div className="flex items-end justify-between mb-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">
            Latest Programs
          </p>
          <h2 className="text-2xl lg:text-3xl font-bold mt-2 text-secondary">
            Featured Training Courses
          </h2>
        </div>
        <Link
          to="/courses"
          className="hidden sm:inline-flex items-center gap-1.5 text-sm text-primary hover:underline"
        >
          View all <ArrowRightCircle className="size-4" />
        </Link>
      </div>

      {courses.isPending ? (
        <div aria-label="Loading featured courses" role="status">
          <span className="sr-only">Loading featured courses</span>
          <div aria-hidden="true">
            <CardGridSkeleton count={6} />
          </div>
        </div>
      ) : courses.data && courses.data.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {courses.data.slice(0, 6).map((c, i) => (
            <CourseCard key={c.id} course={c} index={i} />
          ))}
        </div>
      ) : courses.isError ? (
        <div className="rounded-xl border border-border bg-card p-6 text-sm text-muted-foreground">
          Featured courses are temporarily unavailable. Please try again
          shortly.
        </div>
      ) : null}
    </section>
  );
}

export default FeaturedCourses;
