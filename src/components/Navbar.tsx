"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import { MagneticButton, TextRollLink } from "@/components/MotionPrimitives";
import ThemeToggle from "@/components/ui/ThemeToggle";
import Logo from "@/components/brand/Logo";
import { SERVICES } from "@/data/soft7Data";

const SERVICE_CATEGORIES = [
  {
    category: "Messaging & AI Growth",
    slugs: ["whatsapp-api", "ai-business-automation", "crm-lead-management"],
  },
  {
    category: "Product & Platform Engineering",
    slugs: [
      "custom-software-development",
      "mobile-app-development",
      "web-development",
    ],
  },
  {
    category: "Scale, SaaS & Enterprise",
    slugs: [
      "white-label-saas-development",
      "it-consulting-managed-services",
      "system-integration",
    ],
  },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setServicesOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  const navLinkClass = (active: boolean) =>
    `relative text-sm font-medium transition-colors py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--text-accent-strong)] rounded ${
      active
        ? "text-[var(--text-primary)]"
        : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
    }`;

  return (
    <header
      style={{
        backgroundColor: scrolled
          ? "var(--nav-bg-scrolled)"
          : "var(--nav-bg)",
      }}
      className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-md transition-all duration-300 ${
        scrolled
          ? "border-b border-[var(--border-subtle)] shadow-[0_8px_30px_rgba(0,0,0,0.16)]"
          : "border-b border-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-6">
        {/* Official SOFT7 Logo (single instance, proportions & colors preserved) */}
        <Link
          href="/"
          aria-label="SOFT7 Technology Home"
          className="flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--text-accent-strong)] rounded-md"
        >
          <Logo height={28} priority />
        </Link>

        {/* Clean Horizontal Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7"
          ref={dropdownRef}
        >
          <div className={navLinkClass(isActive("/"))}>
            <TextRollLink href="/" label="Home" />
            {isActive("/") && (
              <span className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[var(--text-accent-strong)] rounded-full" />
            )}
          </div>

          {/* Services Categorized Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              className={`relative inline-flex items-center gap-1 text-sm font-medium transition-colors py-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--text-accent-strong)] rounded ${
                isActive("/services") || servicesOpen
                  ? "text-[var(--text-accent-strong)]"
                  : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  servicesOpen
                    ? "rotate-180 text-[var(--text-accent-strong)]"
                    : ""
                }`}
              />
              {isActive("/services") && !servicesOpen && (
                <span className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[var(--text-accent-strong)] rounded-full" />
              )}
            </button>

            <AnimatePresence>
              {servicesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  role="menu"
                  style={{ backgroundColor: "var(--nav-dropdown-bg)" }}
                  className="absolute left-1/2 -translate-x-1/2 top-full mt-3.5 w-[700px] rounded-2xl border border-[var(--border-strong)] p-5 shadow-[0_24px_64px_-12px_rgba(0,0,0,0.45)]"
                >
                  <div className="grid grid-cols-3 gap-5">
                    {SERVICE_CATEGORIES.map((group) => {
                      const items = group.slugs
                        .map((slug) => SERVICES.find((s) => s.slug === slug))
                        .filter((s): s is NonNullable<typeof s> => Boolean(s));

                      return (
                        <div key={group.category} className="space-y-2">
                          <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-accent-strong)] px-2 pb-1.5 border-b border-[var(--border-subtle)]">
                            {group.category}
                          </div>
                          <div className="space-y-1">
                            {items.map((svc) => (
                              <Link
                                key={svc.slug}
                                href={`/services/${svc.slug}`}
                                role="menuitem"
                                onClick={() => setServicesOpen(false)}
                                className="group/item block rounded-lg px-2 py-2 hover:bg-[var(--bg-hover)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--text-accent-strong)]"
                              >
                                <div className="text-xs font-semibold text-[var(--text-primary)] group-hover/item:text-[var(--text-accent-strong)] transition-colors">
                                  {svc.title}
                                </div>
                                <div className="text-[11px] text-[var(--text-muted)] line-clamp-1 mt-0.5">
                                  {svc.tagline}
                                </div>
                              </Link>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-4 pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between px-2">
                    <span className="text-xs text-[var(--text-muted)]">
                      End-to-end messaging, AI &amp; engineering
                    </span>
                    <Link
                      href="/services"
                      onClick={() => setServicesOpen(false)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-accent-strong)] hover:underline"
                    >
                      Explore all 9 services <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className={navLinkClass(isActive("/solutions"))}>
            <TextRollLink href="/solutions/ecommerce" label="Solutions" />
            {isActive("/solutions") && (
              <span className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[var(--text-accent-strong)] rounded-full" />
            )}
          </div>

          <div className={navLinkClass(isActive("/about"))}>
            <TextRollLink href="/about" label="About Us" />
            {isActive("/about") && (
              <span className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[var(--text-accent-strong)] rounded-full" />
            )}
          </div>

          <div className={navLinkClass(isActive("/contact"))}>
            <TextRollLink href="/contact" label="Contact" />
            {isActive("/contact") && (
              <span className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[var(--text-accent-strong)] rounded-full" />
            )}
          </div>
        </nav>

        {/* Desktop Theme Switcher + CTA */}
        <div className="hidden md:flex items-center gap-3 shrink-0">
          <ThemeToggle />
          <MagneticButton
            href="/contact"
            className="px-5 py-2 text-sm font-semibold text-[var(--cta-text)] bg-[var(--cta-bg)] hover:bg-[var(--cta-hover-bg)] hover:text-[var(--cta-hover-text)] rounded-full transition-colors inline-flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--text-accent-strong)]"
          >
            Let&apos;s Talk
          </MagneticButton>
        </div>

        {/* Mobile Theme Switcher + Menu Toggle */}
        <div className="md:hidden flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="p-2 rounded-lg text-[var(--text-primary)] hover:bg-[var(--bg-hover)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--text-accent-strong)]"
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Responsive Animated Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            style={{ backgroundColor: "var(--nav-dropdown-bg)" }}
            className="md:hidden overflow-hidden border-t border-[var(--border-subtle)]"
          >
            <div className="px-5 py-5 space-y-3">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className={`block py-1.5 text-base font-medium ${
                  isActive("/")
                    ? "text-[var(--text-accent-strong)]"
                    : "text-[var(--text-primary)]"
                }`}
              >
                Home
              </Link>

              <div>
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen((prev) => !prev)}
                  aria-expanded={mobileServicesOpen}
                  className="w-full flex items-center justify-between py-1.5 text-base font-medium text-[var(--text-primary)]"
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[var(--text-accent-strong)] transition-transform duration-200 ${
                      mobileServicesOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {mobileServicesOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.18 }}
                      className="overflow-hidden mt-2 pl-3 border-l border-[var(--text-accent-strong)]/40 space-y-3"
                    >
                      {SERVICE_CATEGORIES.map((group) => (
                        <div key={group.category} className="space-y-1">
                          <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-accent-strong)]">
                            {group.category}
                          </div>
                          {group.slugs.map((slug) => {
                            const svc = SERVICES.find((s) => s.slug === slug);
                            if (!svc) return null;
                            return (
                              <Link
                                key={svc.slug}
                                href={`/services/${svc.slug}`}
                                onClick={() => setMobileOpen(false)}
                                className="block text-sm text-[var(--text-muted)] hover:text-[var(--text-primary)] py-0.5"
                              >
                                {svc.title}
                              </Link>
                            );
                          })}
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link
                href="/solutions/ecommerce"
                onClick={() => setMobileOpen(false)}
                className={`block py-1.5 text-base font-medium ${
                  isActive("/solutions")
                    ? "text-[var(--text-accent-strong)]"
                    : "text-[var(--text-primary)]"
                }`}
              >
                Solutions
              </Link>

              <Link
                href="/about"
                onClick={() => setMobileOpen(false)}
                className={`block py-1.5 text-base font-medium ${
                  isActive("/about")
                    ? "text-[var(--text-accent-strong)]"
                    : "text-[var(--text-primary)]"
                }`}
              >
                About Us
              </Link>

              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className={`block py-1.5 text-base font-medium ${
                  isActive("/contact")
                    ? "text-[var(--text-accent-strong)]"
                    : "text-[var(--text-primary)]"
                }`}
              >
                Contact
              </Link>

              <div className="pt-3 border-t border-[var(--border-subtle)]">
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="block w-full py-2.5 text-center text-sm font-semibold text-[var(--cta-text)] bg-[var(--cta-bg)] rounded-full"
                >
                  Let&apos;s Talk
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
