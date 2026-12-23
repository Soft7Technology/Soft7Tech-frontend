"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import Logo from "@/components/brand/Logo";
import Button from "@/components/ui/Button";
import ThemeToggle from "@/components/ui/ThemeToggle";

/**
 * Main navigation: Home | About | Capabilities | Our Work | Contact,
 * theme switch and "Let's talk".
 * - Transparent over the hero, liquid glass once the page scrolls.
 * - Phones: full-screen menu in large display type (Esc closes it,
 *   focus returns to the menu button, page scroll is locked while open).
 * Capabilities points at /services until the /capabilities pages exist
 * (Phase 7).
 */

const NAV = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Capabilities" },
  { href: "/work", label: "Our Work" },
  { href: "/products", label: "Products" },
  { href: "/contact", label: "Contact" },
] as const;

export default function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Match the theme of the section under the header (the dark About and
  // Approach, the footer), so the glass never turns muddy.
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = header.offsetHeight / 2;
      const under = document
        .elementsFromPoint(window.innerWidth / 2, y)
        .find((el) => !header.contains(el));
      const theme =
        under?.closest("[data-theme]")?.getAttribute("data-theme") ??
        document.documentElement.getAttribute("data-theme");
      if (theme && header.dataset.theme !== theme) header.dataset.theme = theme;
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const mo = new MutationObserver(schedule);
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
      subtree: true,
    });
    return () => {
      cancelAnimationFrame(raf);
      mo.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  // Close the menu after navigation.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    if (open) setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    // Lets other fixed UI (the WhatsApp button) step aside while the menu is open.
    document.documentElement.dataset.menu = "open";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = prev;
      delete document.documentElement.dataset.menu;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300 ${
        scrolled && !open ? "s7-glass" : ""
      }`}
    >
      <div className="s7-container flex h-[var(--nav-h)] items-center justify-between gap-6">
        <Link href="/" aria-label="SOFT7 Technology, home" className="shrink-0">
          <Logo height={30} priority />
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-9">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`relative py-2 font-display text-[0.9375rem] font-medium transition-colors duration-200 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-accent after:transition-transform after:duration-300 after:ease-s7-out hover:text-ink ${
                    isActive(item.href)
                      ? "text-ink after:scale-x-100"
                      : "text-ink-2 after:scale-x-0 hover:after:scale-x-100"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <span className="hidden sm:block">
            <Button href="/contact">Let&apos;s talk</Button>
          </span>
          <button
            ref={menuButton}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-11 w-11 items-center justify-center text-ink lg:hidden"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile / tablet menu */}
      <div
        id="site-menu"
        hidden={!open}
        className="fixed inset-x-0 bottom-0 top-[var(--nav-h)] overflow-y-auto bg-surface-0 lg:hidden"
      >
        <nav aria-label="Mobile" className="s7-container flex min-h-full flex-col justify-between pb-10 pt-8">
          <ul className="border-t border-line">
            {NAV.map((item) => (
              <li key={item.href} className="border-b border-line">
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className="block py-5 font-display text-display-m font-semibold text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <Button href="/contact" size="lg" className="w-full">
              Let&apos;s talk
            </Button>
          </div>
        </nav>
      </div>
    </header>
  );
}
