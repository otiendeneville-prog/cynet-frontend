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
import { Link } from "react-router-dom";
import { GoogleAnalytics, useGoogleAnalytics } from 'tanstack-router-ga4'
import TopNav from "@/components/site/topNav";
import { api } from "@/lib/api-client";
import { courseCategories } from "@/lib/wp";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 5 * 60 * 1000, refetchOnWindowFocus: false },
  },
});

export const Route = createRootRoute({

  loader: async () => {
    const [courseCategories, courses] = await Promise.all([
      api.listCategories().catch(() => []),
      api.listCourses().catch(() => []),
    ]);
    return { courseCategories, courses };
  },
  staleTime: 5 * 60 * 1000,
  head: () => ({
    meta: [
      { charSet: "UTF-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1.0" },
      {
        title: "Cynet East Africa Consultancy-Cynet East Africa Consultancy",
      },


      {
        name: "description",
        content:
          "NITA-approved courses delivered in Nairobi, online, or in-house at your offices. 1,000+ professionals trained since 2020.",
      },
      { property: "og:type", content: "website" },
      {
        property: "og:title",
        content:
          "Empowering Professionals Through Expert Training & Consultancy",
      },
      {
        property: "og:description",
        content: ".",
      },
      {
        property: "og:image",
        content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/...",
      },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content:
          "Empowering Professionals Through Expert Training & Consultancy",
      },
      {
        name: "twitter:description",
        content:
          "Empowering Professionals Through Expert Training & Consultancy",
      },
      {
        name: "twitter:image",
        content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/...",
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
        href: "/assets/favicon-cynet.png"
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
            <FloatingWhatsApp
              onClick={() => event.event("whatsapp_clicked", {
                location: "__root",
                destination: "FloatingWhatsApp",
              })}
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
