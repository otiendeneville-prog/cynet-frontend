import { createFileRoute } from "@tanstack/react-router";
import HeroSection from "@/components/site/HeroSection";
import FeaturedCourses from "@/components/site/FeaturedCourses";
import CategoriesSection from "@/components/site/CategoriesSection";
import CompanyDetails from "@/components/site/CompanyDetails";
import ClientCarousel from "@/components/site/ClientCarousel";
import Testimonials from "@/components/site/Testimonial";
import BestPatner from "@/components/site/BestPatner";
import OurServices from "@/components/site/OurServices";
import { api } from "@/lib/api-client";
import { absoluteUrl } from "@/lib/site-config";

export const Route = createFileRoute("/")({
  head: async () => {
    try {
      const title =
        "Cynet East Africa — Empowering Professionals Through Expert Training & Consultancy";

      const description =
        "At Cynet East Africa, we specialize in providing high-impact training, research, and consultancy services to individuals and organizations across various industries.";

      return {
        meta: [
          { title },
          { name: "description", content: description },
          { property: "og:title", content: title },
          { property: "og:description", content: description },
        ],
        links: [{ rel: "canonical", href: absoluteUrl("/") }],
      };
    } catch (error) {
      console.error("Failed to load homepage SEO data:", error);
      return {
        meta: [],
        links: [{ rel: "canonical", href: absoluteUrl("/") }],
      };
    }
  },
  loader: async () => {
    const [categories, courses] = await Promise.all([
      api.listCategories().catch((error) => {
        console.warn("Failed to load homepage categories:", error);
        return [];
      }),
      api.listCourses({ page: 1 }),
    ]);

    return { categories, courses };
  },
  pendingMs: 100,
  pendingMinMs: 300,
  pendingComponent: HomePending,
  component: Home,
});

function HomePending() {
  return (
    <div>
      <HeroSection />
      <CategoriesSection categories={[]} isLoading />
      <OurServices />
      <FeaturedCourses courses={[]} isLoading />
      <ClientCarousel />
      {/* <CompanyDetails /> */}
      <Testimonials />
      <BestPatner />
    </div>
  );
}

function Home() {
  const { categories, courses } = Route.useLoaderData();

  return (
    <div>
      <HeroSection />
      <CategoriesSection categories={categories} />
      <OurServices />
      <FeaturedCourses courses={courses} />
      <ClientCarousel />
      {/* <CompanyDetails /> */}
      <Testimonials />
      <BestPatner />
    </div>
  );
}

export default Home;
