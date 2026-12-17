"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Star from "@/components/ui/Star";

const NAV_LINKS = [
  { href: "/about", label: "About" },
  { href: "/gallery", label: "Gallery" },
  { href: "/services", label: "Services" },
  { href: "/aftercare", label: "Aftercare" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className="sticky top-0 z-40 border-b border-starry/20 bg-midnight/75 backdrop-blur-md"
      onKeyDown={(event) => {
        if (event.key === "Escape") closeMenu();
      }}
    >
      <Container className="flex h-18 items-center justify-between gap-6">
        <Link
          href="/"
          onClick={closeMenu}
          className="group flex items-center gap-2 font-display text-2xl font-light tracking-wide text-cream"
        >
          <Star className="size-3.5 transition-transform duration-500 group-hover:rotate-45" />
          Kuro Tattoo
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-8 text-sm tracking-wide">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative py-2 transition-colors hover:text-cream ${
                      active ? "text-cream" : "text-bluegray"
                    } after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-gold after:transition-transform ${
                      active ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Button text="Inquire" href="/inquire" variant="primary" />
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full text-cream hover:bg-ultramarine/50 md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="size-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            >
              {menuOpen ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 8h16M4 16h16" />
              )}
            </svg>
          </button>
        </div>
      </Container>

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        hidden={!menuOpen}
        className="border-t border-starry/20 bg-midnight/95 md:hidden"
      >
        <Container className="py-4">
          <ul className="flex flex-col">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={closeMenu}
                    aria-current={active ? "page" : undefined}
                    className={`flex min-h-12 items-center gap-3 border-b border-starry/10 font-display text-xl font-light ${
                      active ? "text-cream" : "text-bluegray hover:text-cream"
                    }`}
                  >
                    {active && <Star className="size-2.5" />}
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </Container>
      </nav>
    </header>
  );
}
