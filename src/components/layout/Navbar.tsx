"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, Mail, ChevronDown, Zap, Shield, Star, ChevronUp } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { PHONE, PHONE_HREF, EMAIL, EMAIL_HREF, SERVICES, COMPANY_NAME, WINTER_READY_ENABLED } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { SocialLinks } from "@/components/shared/SocialLinks";
import { ThemeToggle } from "@/components/shared/ThemeToggle";

const BASE_NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/property-managers", label: "Property Managers" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

const WINTER_LINK = { href: "/winter-ready", label: "Winter Ready" };

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const pathname = usePathname();

  const NAV_LINKS = WINTER_READY_ENABLED
    ? [
        ...BASE_NAV_LINKS.slice(0, 3),
        WINTER_LINK,
        ...BASE_NAV_LINKS.slice(3),
      ]
    : BASE_NAV_LINKS;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close sheet on route change
  useEffect(() => {
    setSheetOpen(false);
  }, [pathname]);

  return (
    <>
      {/* Skip to content */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 z-[200] bg-white dark:bg-gray-900 text-primary dark:text-accent-light font-semibold px-4 py-2 rounded-lg shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        Skip to main content
      </a>

      {/* Trust bar */}
      <div className="bg-primary text-white py-2 px-4 text-xs">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-accent-light" aria-hidden="true" />
              Licensed &amp; Insured in Ontario
            </span>
            <span className="hidden sm:flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-accent-light" aria-hidden="true" />
              Available 24/7
            </span>
            <Link href="/warranty" className="hidden sm:flex items-center gap-1.5 text-accent-light font-semibold hover:text-white transition-colors">
              <Shield className="w-3.5 h-3.5" aria-hidden="true" />
              2 Years Parts & Labour, Up to 5 Years on Glass
            </Link>
            <span className="hidden lg:flex items-center gap-1.5">
              <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" aria-hidden="true" />
              5-Star Rated GTA Glass Experts
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={PHONE_HREF}
              className="font-semibold text-accent-light hover:text-white transition-colors"
              aria-label={`Call us at ${PHONE}`}
            >
              {PHONE}
            </a>
            <a
              href={EMAIL_HREF}
              className="hidden md:flex items-center gap-1 text-blue-200 hover:text-white transition-colors"
              aria-label={`Email us at ${EMAIL}`}
            >
              <Mail className="w-3 h-3" aria-hidden="true" />
              {EMAIL}
            </a>
            <span className="hidden md:block w-px h-3 bg-blue-700" aria-hidden="true" />
            <SocialLinks
              size={14}
              containerClassName="hidden md:flex items-center gap-2.5"
              linkClassName="text-blue-300 hover:text-white transition-colors duration-150"
            />
          </div>
        </div>
      </div>

      {/* Main navbar */}
      <header
        className={cn(
          "sticky top-0 z-50 bg-white/95 dark:bg-gray-950/95 backdrop-blur-sm border-b border-gray-100 dark:border-gray-800 transition-shadow duration-300",
          scrolled && "shadow-md"
        )}
      >
        <nav
          className="max-w-7xl mx-auto px-4 md:px-8 h-20 md:h-28 flex items-center justify-between gap-4"
          aria-label="Main navigation"
        >
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 rounded"
            aria-label={`${COMPANY_NAME} - Home`}
          >
            <Image
              src="/images/logo.png"
              alt={`${COMPANY_NAME} logo`}
              width={220}
              height={82}
              className="h-16 md:h-20 w-auto object-contain"
              loading="eager"
            />
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-0.5">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-3 py-2 rounded-lg text-[13px] font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                  link.href === "/winter-ready"
                    ? "text-accent font-semibold bg-accent/10 hover:bg-accent/20"
                    : pathname === link.href
                      ? "text-primary dark:text-accent-light bg-primary-50 dark:bg-gray-800 font-semibold"
                      : "text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-accent-light hover:bg-gray-50 dark:hover:bg-gray-800"
                )}
              >
                {link.label}
              </Link>
            ))}

            {/* Services dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <Link
                href="/services"
                className={cn(
                  "flex items-center gap-1 px-3 py-2 rounded-lg text-[13px] font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                  pathname.startsWith("/services")
                    ? "text-primary dark:text-accent-light bg-primary-50 dark:bg-gray-800 font-semibold"
                    : "text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-accent-light hover:bg-gray-50 dark:hover:bg-gray-800"
                )}
                aria-expanded={servicesOpen}
                aria-haspopup="true"
                onFocus={() => setServicesOpen(true)}
                onBlur={() => setTimeout(() => setServicesOpen(false), 150)}
              >
                Services
                <ChevronDown
                  className={cn(
                    "w-4 h-4 transition-transform duration-200",
                    servicesOpen && "rotate-180"
                  )}
                  aria-hidden="true"
                />
              </Link>

              <div
                className={cn(
                  "absolute top-full left-0 mt-1 w-64 bg-white dark:bg-gray-900 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 py-2 z-50 transition-all duration-200",
                  servicesOpen
                    ? "opacity-100 visible translate-y-0"
                    : "opacity-0 invisible -translate-y-1 pointer-events-none"
                )}
              >
                <Link
                  href="/services"
                  className="block px-4 py-2 text-sm font-semibold text-primary dark:text-accent-light hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                  onClick={() => setServicesOpen(false)}
                >
                  All Services
                </Link>
                <div className="h-px bg-gray-100 dark:bg-gray-700 my-1" />
                <Link
                  href="/window-repair-toronto"
                  className="block px-4 py-2 text-sm font-medium text-gray-900 dark:text-gray-100 hover:text-primary dark:hover:text-accent-light hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                  onClick={() => setServicesOpen(false)}
                >
                  Window Repair
                </Link>
                {SERVICES.map((service) => (
                  <Link
                    key={service.slug}
                    href={service.href}
                    className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-accent-light hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                    onClick={() => setServicesOpen(false)}
                  >
                    {service.shortTitle}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-2 shrink-0">
            <ThemeToggle />
            <a
              href={PHONE_HREF}
              className="flex items-center gap-2 text-[13px] font-semibold text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-accent-light whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-1 rounded"
              aria-label={`Call us at ${PHONE}`}
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="hidden xl:inline">{PHONE}</span>
            </a>
            <Link
              href="/contact"
              className="bg-accent hover:bg-accent-dark text-white text-[13px] font-semibold px-4 py-2.5 rounded-md shadow-sm hover:shadow-md whitespace-nowrap transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 active:scale-95"
            >
              Get Quote
            </Link>
          </div>

          {/* Mobile menu */}
          <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
            <div className="flex items-center gap-1 lg:hidden">
              <ThemeToggle />
              <SheetTrigger
                className="p-2 rounded-lg text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-accent-light hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                aria-label="Open navigation menu"
              >
                <Menu className="w-6 h-6" aria-hidden="true" />
              </SheetTrigger>
            </div>
            <SheetContent side="right" className="w-80 p-0 overflow-y-auto bg-white dark:bg-gray-950">
              <div className="flex items-center justify-between p-4 border-b border-gray-100 dark:border-gray-800">
                <Link
                  href="/"
                  className="flex items-center"
                  onClick={() => setSheetOpen(false)}
                >
                  <Image
                    src="/images/logo.png"
                    alt={`${COMPANY_NAME} logo`}
                    width={130}
                    height={48}
                    className="h-10 w-auto object-contain"
                  />
                </Link>
                <button
                  onClick={() => setSheetOpen(false)}
                  className="p-1 rounded-lg text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                  aria-label="Close navigation menu"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <div className="p-4 flex flex-col gap-1">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setSheetOpen(false)}
                    className={cn(
                      "block px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                      link.href === "/winter-ready"
                        ? "text-accent font-semibold bg-accent/10"
                        : pathname === link.href
                          ? "text-primary dark:text-accent-light bg-primary-50 dark:bg-gray-800 font-semibold"
                          : "text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-accent-light hover:bg-gray-50 dark:hover:bg-gray-800"
                    )}
                  >
                    {link.label}
                  </Link>
                ))}

                {/* Services accordion */}
                <div>
                  <div className="flex items-center">
                    <Link
                      href="/services"
                      onClick={() => setSheetOpen(false)}
                      className={cn(
                        "flex-1 px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                        pathname.startsWith("/services")
                          ? "text-primary dark:text-accent-light font-semibold"
                          : "text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-accent-light hover:bg-gray-50 dark:hover:bg-gray-800"
                      )}
                    >
                      Services
                    </Link>
                    <button
                      onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                      className="p-3 text-gray-500 dark:text-gray-400 hover:text-primary dark:hover:text-accent-light transition-colors"
                      aria-expanded={mobileServicesOpen}
                      aria-label="Expand services list"
                    >
                      {mobileServicesOpen ? (
                        <ChevronUp className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="w-4 h-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                  <div
                    className={cn(
                      "pl-4 flex flex-col gap-1 mt-1 overflow-hidden transition-all duration-200",
                      mobileServicesOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                    )}
                  >
                    <Link
                      href="/services"
                      onClick={() => setSheetOpen(false)}
                      className="block px-4 py-2 text-sm font-semibold text-primary dark:text-accent-light hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors"
                    >
                      All Services
                    </Link>
                    <Link
                      href="/window-repair-toronto"
                      onClick={() => setSheetOpen(false)}
                      className="block px-4 py-2 text-sm font-medium text-gray-800 dark:text-gray-200 hover:text-primary dark:hover:text-accent-light hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors"
                    >
                      Window Repair
                    </Link>
                    {SERVICES.map((service) => (
                      <Link
                        key={service.slug}
                        href={service.href}
                        onClick={() => setSheetOpen(false)}
                        className="block px-4 py-2 text-sm text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-accent-light hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors"
                      >
                        {service.shortTitle}
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-100 dark:border-gray-800 flex flex-col gap-3">
                  <a
                    href={PHONE_HREF}
                    className="flex items-center justify-center gap-2 bg-primary text-white font-semibold px-4 py-3 rounded-md hover:bg-primary-700 transition-colors"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    Call {PHONE}
                  </a>
                  <Link
                    href="/contact"
                    onClick={() => setSheetOpen(false)}
                    className="flex items-center justify-center bg-accent hover:bg-accent-dark text-white font-semibold px-4 py-3 rounded-md transition-colors"
                  >
                    Get Quote
                  </Link>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </nav>
      </header>
    </>
  );
}
