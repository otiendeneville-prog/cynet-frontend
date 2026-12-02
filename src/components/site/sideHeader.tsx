import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { MegaMenu } from "./MegaMenu";
import { ThemeToggle } from "./ThemeToggle";
import { MobileMenu } from "./MobileMenu";
import SearchBar from "./SearchBar";
import { useGoogleAnalytics } from "tanstack-router-ga4";

export function SiteHeader() {
  const { event } = useGoogleAnalytics();
  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3"
          onClick={() => event("logo_clicked", {
            location: "siteHeader",
            destination: "/"
          })}
        >
          {/* Logo */}
          <img
            src="/assets/Logo-cynet.png"
            alt="Cynet East Africa Consultancy"
            className="h-[30px] w-auto object-contain"
          />
        </Link>

        <div className="hidden lg:block">
          <MegaMenu />
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button
            variant="default"
            size="sm"
            className="hidden rounded-full px-4 sm:inline-flex"
          >
            Sign In
          </Button>
          <MobileMenu />
        </div>
      </div>

      <SearchBar />
    </header>
  );
}
