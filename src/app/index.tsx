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

export const Route = createFileRoute("/")({
  loader: async () => {
    try {
      return { coures: await api.listCourses({ page: 1 }) };
    }
    catch (error) {
      console.log("Failed to load the courses:", error);
      return { courses: [] };
    }
  },
  head: async () => {
    try {

      const title = "Cynet East Africa — Empowering Professionals Through Expert Training & Consultancy";

      const description =
        "At Cynet East Africa, we specialize in providing high-impact training, research, and consultancy services to individuals and organizations across various industries.";

      return {
        meta: [
          { title },
          { name: "description", content: description },
          { property: "og:title", content: title },
          { property: "og:description", content: description },
        ],
      };
    } catch (error) {
      console.error("Failed to load homepage SEO data:", error);
      return { meta: [] }; // falls back to root __root.tsx defaults
    }
  },
  component: Home,
});

function Home() {
  const { courses } = Route.useLoaderData();
  return (
    <div>
      <HeroSection />
      <CategoriesSection />
      <OurServices />
      <FeaturedCourses courses={changed} />
      <ClientCarousel />
      {/* <CompanyDetails /> */}
      <Testimonials />
      <BestPatner />
    </div>
  );
}

export default Home;
