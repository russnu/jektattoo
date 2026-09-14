import Link from "next/link";
export default function Footer() {
  return (
    <footer>
      <div className="text-sm px-20 py-10 grid sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-4 font-mono text-secondary items-start">
        <div>
          <h1 className="text-xl font-serif font-semibold text-primary mb-3 mt-3">
            JekMNL Tattoo
          </h1>
          <p>Custom tattoos, thoughtfully designed for you and your body.</p>
        </div>
        <div>
          <h1 className="text-xs font-sans font-semibold text-foreground tracking-tighter mb-3 mt-3">
            EXPLORE
          </h1>
          <ul className="space-y-2">
            <li>
              <Link href="/gallery">Gallery</Link>
            </li>
            <li>
              <Link href="/about">About</Link>
            </li>
            <li>
              <Link href="/services">Services</Link>
            </li>
            <li>
              <Link href="/aftercare">Aftercare</Link>
            </li>
            <li>
              <Link href="/contact">Contact</Link>
            </li>
          </ul>
        </div>
        <div>
          <h1 className="text-xs font-sans font-semibold text-foreground tracking-tighter mb-2 mt-3">
            ARCHIVE
          </h1>
          <ul className="space-y-2">
            <li>
              <Link href="/archive/selected-work">Selected Work</Link>
            </li>
            <li>
              <Link href="/archive/instagram">Instagram</Link>
            </li>
            <li>
              <Link href="/archive/facebook">Facebook</Link>
            </li>
          </ul>
        </div>
        <div>
          <h1 className="text-xs font-sans font-semibold text-foreground tracking-tighter mb-2 mt-3">
            INQUIRIES
          </h1>
          <ul className="space-y-2">
            <li>
              <Link href="mailto:jekmnl@gmail.com">jekmnl@gmail.com</Link>
            </li>
            <li>Rosario, Pasig City</li>
            <li>Philippines</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
