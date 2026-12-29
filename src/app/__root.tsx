import {
  Outlet,
  createRootRoute,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import appCss from "./globals.css?url";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Footer } from "@/components/site/Footer";
import { SiteHeader } from "@/components/site/sideHeader";
import { ThemeProvider } from "@/components/site/ThemeProvider";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { FloatingWhatsApp } from "@digicroz/react-floating-whatsapp";
import { GoogleAnalytics, useGoogleAnalytics } from "tanstack-router-ga4";
import { SITE_URL } from "@/lib/site-config";
import NavigationProgress from "@/components/site/top-nav/navigation-progress";
import TopNav from "@/components/site/topNav";
import { api } from "@/lib/api-client";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 5 * 60 * 1000, refetchOnWindowFocus: false },
  },
});

export const Route = createRootRoute({
  loader: async () => {
    const [categories, courses] = await Promise.all([
      api.listCategories().catch(() => []),
      api.listCourses().catch(() => []),
    ]);
    return { categories, courses };
  },
  staleTime: 5 * 60 * 1000,
  head: () => ({
    meta: [
      { charSet: "UTF-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1.0" },
      {
        title: "Cynet East Africa | Professional Training & Consultancy",
      },

      {
        name: "description",
        content:
          "Professional training, research, and consultancy in Nairobi and across East Africa. Explore expert-led corporate courses, online training, and in-house programs.",
      },
      { property: "og:type", content: "website" },
      {
        property: "og:title",
        content: "Cynet East Africa | Professional Training & Consultancy",
      },
      {
        property: "og:description",
        content:
          "Professional training, research, and consultancy in Nairobi and across East Africa.",
      },
      {
        property: "og:image",
        content: `${SITE_URL}/assets/Logo-cynet.png`,
      },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Cynet East Africa | Professional Training & Consultancy",
      },
      {
        name: "twitter:description",
        content:
          "Professional training, research, and consultancy in Nairobi and across East Africa.",
      },
      {
        name: "twitter:image",
        content: `${SITE_URL}/assets/Logo-cynet.png`,
      },

      {
        name: "google-site-verification",
        content: "pdOAd7qjHCoS3jbyiLvqgOJf4F6cp3hRyZ3vpYwIKTo",
      },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "icon",
        type: "image/png",
        href: "/assets/favicon-cynet.png",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap",
      },
    ],
    scripts: [{ src: "https://elfsightcdn.com/platform.js", async: true }],
  }),
  component: RootLayout,
});

function RootLayout() {
  const event = useGoogleAnalytics();
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className="antialiased">
        <GoogleAnalytics measurementId="G-1F9E6VWL05" />
        <ThemeProvider>
          <QueryClientProvider client={queryClient}>
            <TooltipProvider>

              <div className="min-h-screen flex flex-col bg-background text-foreground">
                <TopNav />
                <SiteHeader />
                <main className="flex-1">
                  <Outlet />
                </main>
                <Footer />
              </div>
              <Toaster />
              <Sonner />
            </TooltipProvider>
            <NavigationProgress />

            <FloatingWhatsApp
              onClick={() =>
                event.event("whatsapp_clicked", {
                  location: "__root",
                  destination: "FloatingWhatsApp",
                })
              }
              phoneNumber="254792972525"
              accountName="Cynet East Africa Consultancy"
              avatar="/assets/Logo-cynet.png"
              statusMessage="Typically replies within 1 hour"
              chatMessage="Hello! 👋 How can we help you today?"
              darkMode={false}
              allowClickAway={false}
              allowEsc={true}
              notification={true}
              notificationSound={true}
            />
          </QueryClientProvider>
        </ThemeProvider>
        <Scripts />
      </body>
    </html>
  );
}
