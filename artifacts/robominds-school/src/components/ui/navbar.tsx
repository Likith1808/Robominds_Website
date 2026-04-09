import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "wouter";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";

import { cn } from "@/lib/utils";

/** Reserves space for the fixed announcement + main nav so content is not hidden underneath. */
export function SiteHeaderSpacer({
  announcementVisible = true,
}: {
  announcementVisible?: boolean;
}) {
  return (
    <div
      className="shrink-0 transition-[height] duration-200"
      style={{ height: announcementVisible ? "6.5rem" : "5.1rem" }}
      aria-hidden
    />
  );
}

const defaultMenuItems = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Admissions", href: "/admissions" },
  { name: "Academics", href: "/academics" },
  { name: "Student Life", href: "/student-life" },
  { name: "Gallery", href: "/gallery" },
  { name: "Events", href: "/events" },
  { name: "Parents Corner", href: "/parents-corner" },
  { name: "Contact Us", href: "/contact" },
];

export function Header({
  onAnnouncementVisibilityChange,
}: {
  onAnnouncementVisibilityChange?: (visible: boolean) => void;
}) {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isAnnouncementVisible, setIsAnnouncementVisible] = useState(true);
  const [isHidden, setIsHidden] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const getHeroThreshold = () => {
      const heroElement = document.querySelector(
        '[data-hero-banner="true"]',
      ) as HTMLElement | null;
      if (!heroElement) return 120;
      return Math.max(heroElement.offsetHeight - 64, 120);
    };

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 50);
      setIsAnnouncementVisible(currentScrollY < getHeroThreshold());

      if (currentScrollY > 200) {
        if (currentScrollY > lastScrollY.current + 10) {
          setIsHidden(true);
        } else if (lastScrollY.current - currentScrollY > 10) {
          setIsHidden(false);
        }
      } else {
        setIsHidden(false);
      }
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    handleScroll();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [location]);

  useEffect(() => {
    onAnnouncementVisibilityChange?.(isAnnouncementVisible);
  }, [isAnnouncementVisible, onAnnouncementVisibilityChange]);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: isHidden && !isMobileMenuOpen ? -100 : 0 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="fixed left-0 top-0 z-50 w-full"
    >
      {isAnnouncementVisible && (
        <div className="bg-primary px-4 py-2 text-center text-sm font-medium text-primary-foreground">
          <span>
            Admissions Open for 2025–26 — Pre-Primary to Class 5 | Telangana
            State Board |{" "}
          </span>
          <a
            href="tel:+919441868384"
            className="font-bold underline transition-colors hover:text-secondary"
          >
            Call: +91 94418 68384
          </a>
          <Link
            href="/admissions"
            className="ml-3 inline-block rounded-full bg-background px-3 py-0.5 text-xs font-bold text-primary transition-colors hover:bg-secondary hover:text-secondary-foreground"
          >
            Apply Now
          </Link>
        </div>
      )}
      <nav
        className={cn(
          "w-full transition-all duration-500",
          isScrolled
            ? "border-b border-black/5 bg-white/85 py-3 shadow-sm backdrop-blur-xl"
            : "bg-white py-4",
        )}
        data-testid="navbar"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between" aria-label="Main navigation">
            <Link
              href="/"
              aria-label="home"
              className="group flex items-center gap-3"
              data-testid="link-logo"
            >
              <div
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-lg font-bold text-primary-foreground"
                style={{
                  background:
                    "linear-gradient(135deg, hsl(var(--primary)) 0%, hsl(var(--accent)) 55%, hsl(var(--secondary)) 100%)",
                }}
              >
                R
              </div>
              <div className="flex flex-col leading-tight">
                <span className="font-heading text-xl font-bold tracking-tight text-foreground">
                  ROBOMINDS
                </span>
                <span className="text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
                  School
                </span>
              </div>
            </Link>

            <ul className="hidden min-w-0 flex-1 items-center justify-center gap-0.5 px-3 lg:flex xl:gap-1">
              {defaultMenuItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="relative whitespace-nowrap rounded-lg px-2 py-2 text-[14px] font-medium text-muted-foreground transition-colors duration-200 hover:bg-primary/5 hover:text-foreground xl:px-3 xl:text-[15px]"
                    data-testid={`nav-link-${item.name.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="hidden shrink-0 items-center lg:flex">
              <Link
                href="/admissions"
                data-testid="button-enquire"
                className="group relative inline-flex items-center overflow-hidden rounded-full bg-accent px-6 py-2.5 text-sm font-heading font-semibold text-white transition-all duration-300 hover:shadow-lg active:scale-[0.97]"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                <span className="relative">Enquire Now</span>
              </Link>
            </div>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              className="rounded-lg p-2 text-foreground transition-colors hover:bg-primary/5 lg:hidden"
              data-testid="button-menu-toggle"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="overflow-hidden border-b border-black/5 bg-white/95 backdrop-blur-xl lg:hidden"
            >
              <div className="space-y-1 px-4 py-6">
                {defaultMenuItems.map((item, i) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block rounded-lg px-4 py-3 text-base font-medium text-muted-foreground transition-colors hover:bg-primary/5 hover:text-foreground"
                      data-testid={`mobile-nav-${item.name.toLowerCase().replace(/\s+/g, "-")}`}
                    >
                      {item.name}
                    </Link>
                  </motion.div>
                ))}
                <div className="space-y-3 pt-4">
                  <Link
                    href="/admissions"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block rounded-full bg-accent px-6 py-3 text-center text-sm font-heading font-semibold text-white transition-all hover:bg-accent/90"
                  >
                    Enquire Now
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
}
