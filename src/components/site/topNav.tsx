import { Link } from "@tanstack/react-router";
import { useCourses } from "@/hooks/use-courses";

export default function TopNav() {
    const { data: courses = [], isLoading } = useCourses();

    const featuredCourses = courses.slice(0, 20);

    if (isLoading || !featuredCourses.length) return null;

    const scrollingCourses = [...featuredCourses, ...featuredCourses];

    return (
        <div className="w-full overflow-hidden bg-primary text-primary-foreground border-b border-border">
            <div className="py-2 animate-loop-scroll">
                <ul className="flex items-center gap-8 px-4">
                    {scrollingCourses.map((course, index) => (
                        <li
                            key={`${course.id}-${index}`}
                            className="flex items-center gap- shrink-0 text-sm font-medium"
                        >
                            <Link
                                to="/course/$slug"
                                params={{ slug: course.slug } as any}
                                className="hover:opacity-80 transition-opacity whitespace-nowrap"
                            >
                                {course.title}
                            </Link>
                            <span className="opacity-50 select-none">•</span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
