"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { HaloStar, SkyCanvas, Spiral } from "@/components/sky/Brushwork";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Star from "@/components/ui/Star";
import Wordmark from "@/components/ui/Wordmark";
import { sections, type SiteInfo } from "@/lib/site";

const FOCUSABLE =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function Header({ site }: { site: SiteInfo }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const closeMenu = (restoreFocus = false) => {
    setMenuOpen(false);
    if (restoreFocus) toggleRef.current?.focus();
  };

  // Lock page scroll while the full-screen menu is open, and close it
  // if the viewport grows to the desktop navigation breakpoint.
  useEffect(() => {
    if (!menuOpen) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    const desktop = window.matchMedia("(min-width: 768px)");
    const onChange = () => desktop.matches && setMenuOpen(false);
    desktop.addEventListener("change", onChange);
    return () => {
      root.style.overflow = "";
      desktop.removeEventListener("change", onChange);
    };
  }, [menuOpen]);

  // Keep keyboard focus inside the toggle + menu while open; Escape closes.
  const onMenuKeyDown = (event: React.KeyboardEvent) => {
    if (!menuOpen) return;
    if (event.key === "Escape") {
      closeMenu(true);
      return;
    }
    if (event.key !== "Tab" || !menuRef.current || !toggleRef.current) return;
    const items = [
      toggleRef.current,
      ...menuRef.current.querySelectorAll<HTMLElement>(FOCUSABLE),
    ];
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-40 border-b border-ink/8">
      {/* Blur lives on its own layer: a filter on <header> would trap the fixed menu. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-midnight/90 backdrop-blur-md supports-[backdrop-filter]:bg-midnight/72"
      />
      <Container className="flex h-(--header-h) items-center justify-between gap-6">
        <Wordmark
          logo={site.logo}
          name={site.name}
          onClick={() => closeMenu()}
        />

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-9">
            {sections.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={`relative inline-flex py-2 text-[0.9375rem] font-bold transition-colors duration-200 ease-out-expo hover:text-ink ${
                    isActive(link.href) ? "text-ink" : "text-mist"
                  }`}
                >
                  {link.label}
                  {isActive(link.href) && (
                    <Star className="absolute -bottom-1.5 left-1/2 size-2 -translate-x-1/2 fill-moon" />
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden md:block">
          <Button
            text="Inquire"
            href="/inquire"
            variant="primary"
            className="font-bold!"
          />
        </div>

        <div className="md:hidden" onKeyDown={onMenuKeyDown}>
          <button
            ref={toggleRef}
            type="button"
            className="-mr-3 inline-flex min-h-11 items-center gap-3 px-3 text-[0.9375rem] text-ink"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span aria-hidden="true" className="relative block h-3.5 w-5">
              <span
                className={`absolute left-0 h-px w-5 bg-current transition-all duration-300 ease-out-expo ${
                  menuOpen ? "top-[7px] rotate-45" : "top-0.5"
                }`}
              />
              <span
                className={`absolute right-0 h-px bg-current transition-all duration-300 ease-out-expo ${
                  menuOpen ? "top-[7px] w-5 -rotate-45" : "top-3 w-3.5"
                }`}
              />
            </span>
            {menuOpen ? "Close" : "Menu"}
          </button>

          <div
            id="mobile-menu"
            ref={menuRef}
            inert={!menuOpen}
            className={`field-deep fixed inset-x-0 top-(--header-h) bottom-0 z-50 overflow-y-auto transition-[opacity,visibility] duration-300 ease-out-expo ${
              menuOpen ? "visible opacity-100" : "invisible opacity-0"
            }`}
          >
            <SkyCanvas viewBox="0 0 400 800" className="opacity-60">
              <Spiral cx={330} cy={640} r1={210} turns={2.2} density={3} />
              <HaloStar x={64} y={560} size={0.7} delay={1} />
            </SkyCanvas>
            <Container className="relative flex min-h-full flex-col pt-6 pb-10">
              <nav aria-label="Mobile">
                <ul>
                  {sections.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onClick={() => closeMenu()}
                        aria-current={isActive(link.href) ? "page" : undefined}
                        className={`flex min-h-16 items-center gap-4 font-display text-[2.75rem] leading-none tracking-[-0.015em] ${
                          isActive(link.href) ? "text-moon" : "text-ink"
                        }`}
                      >
                        {link.label}
                        {isActive(link.href) && (
                          <Star className="size-3 fill-moon" />
                        )}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
              <Button
                text="Start an inquiry"
                href="/inquire"
                variant="primary"
                className="mt-10 w-full"
                onClick={() => closeMenu()}
              />
              <div className="mt-auto pt-12 text-[0.9375rem] leading-relaxed text-mist">
                <a className="text-link" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
                <p>
                  {site.location.area}, {site.location.country}
                </p>
              </div>
            </Container>
          </div>
        </div>
      </Container>
    </header>
  );
}
