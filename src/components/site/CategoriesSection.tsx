import { Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen } from "lucide-react";
import { useCategories } from "@/hooks/use-courses";
import { ErrorState } from "./Loaders";

function CategoriesSection() {
  const categories = useCategories();

  return (
    <section
      className="border-t border-border bg-card/40"
      aria-busy={categories.isPending}
    >
      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-16 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">
            Specializations
          </p>
          <h2 className="text-2xl lg:text-3xl font-bold mt-2">
            Training Programs by Category
          </h2>
          <p className="mt-3 text-muted-foreground">
            Explore our comprehensive curriculum spanning leadership, data,
            governance, and more.
          </p>
        </div>
        {categories.isPending ? (
          <div aria-label="Loading categories" role="status">
            <span className="sr-only">Loading categories</span>
            <div
              className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-3"
              aria-hidden="true"
            >
              {Array.from({ length: 9 }).map((_, index) => (
                <div
                  key={index}
                  className="h-20 animate-pulse rounded-xl border border-border bg-card"
                >
                  <div className="flex h-full items-center gap-4 p-4">
                    <div className="size-11 shrink-0 animate-pulse rounded-lg bg-muted" />
                    <div className="flex-1 space-y-2">
                      <div className="h-3 w-3/4 animate-pulse rounded bg-muted" />
                      <div className="h-2 w-1/3 animate-pulse rounded bg-muted" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : categories.isError ? (
          <div className="mt-8">
            <ErrorState message="Course categories are temporarily unavailable." />
          </div>
        ) : categories.data && categories.data.length > 0 ? (
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {categories.data.map((c) => (
              <Link
                key={c.id}
                to={`/category/${c.slug}`}
                className="group flex items-center gap-4 rounded-xl border border-border bg-card p-4 hover:border-primary/40transition"
              >
                <div className="size-11 rounded-lg bg-primary/10 text-primary grid place-items-center shrink-0">
                  <BookOpen className="size-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm leading-snug group-hover:text-primary transition-colors">
                    {c.name}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {c.courses_count} courses
                  </p>
                </div>
                <ArrowRight className="size-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition" />
              </Link>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}

export default CategoriesSection;
