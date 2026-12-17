import Link from "next/link";
import Container from "@/components/ui/Container";
import Star from "@/components/ui/Star";

const linkClass = "transition-colors hover:text-cream";
const headingClass =
  "mb-4 font-sans text-xs font-semibold tracking-[0.2em] text-cream uppercase";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-starry/20 bg-midnight/60">
      <Container className="grid gap-10 py-14 text-sm text-bluegray sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
        <div>
          <p className="mb-3 flex items-center gap-2 font-display text-2xl font-light text-cream">
            <Star className="size-3.5" />
            Kuro Tattoo
          </p>
          <p className="max-w-xs leading-relaxed">
            Custom tattoos, thoughtfully designed for you and your body.
          </p>
        </div>
        <div>
          <h2 className={headingClass}>Explore</h2>
          <ul className="space-y-2.5">
            <li>
              <Link className={linkClass} href="/gallery">
                Gallery
              </Link>
            </li>
            <li>
              <Link className={linkClass} href="/about">
                About
              </Link>
            </li>
            <li>
              <Link className={linkClass} href="/services">
                Services
              </Link>
            </li>
            <li>
              <Link className={linkClass} href="/aftercare">
                Aftercare
              </Link>
            </li>
            <li>
              <Link className={linkClass} href="/contact">
                Contact
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className={headingClass}>Archive</h2>
          <ul className="space-y-2.5">
            <li>
              <Link className={linkClass} href="/archive/selected-work">
                Selected Work
              </Link>
            </li>
            <li>
              <Link className={linkClass} href="/archive/instagram">
                Instagram
              </Link>
            </li>
            <li>
              <Link className={linkClass} href="/archive/facebook">
                Facebook
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className={headingClass}>Inquiries</h2>
          <ul className="space-y-2.5">
            <li>
              <Link className={linkClass} href="mailto:jekmnl@gmail.com">
                jekmnl@gmail.com
              </Link>
            </li>
            <li>Rosario, Pasig City</li>
            <li>Philippines</li>
          </ul>
        </div>
      </Container>
      <div className="border-t border-starry/10">
        <Container className="py-6 text-xs text-bluegray/80">
          © {new Date().getFullYear()} Kuro Tattoo
        </Container>
      </div>
    </footer>
  );
}
