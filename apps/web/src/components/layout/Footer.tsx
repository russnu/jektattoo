import Link from "next/link";
import { HaloStar, SkyCanvas, Spiral } from "@/components/sky/Brushwork";
import CurveEdge from "@/components/sky/CurveEdge";
import Container from "@/components/ui/Container";
import Wordmark from "@/components/ui/Wordmark";
import { sections, type SiteInfo } from "@/lib/site";

const linkClass =
  "transition-colors duration-200 ease-out-expo hover:text-moon";
const headingClass = "mb-5 text-[0.8125rem] tracking-[0.02em] text-cyan";

export default function Footer({ site }: { site: SiteInfo }) {
  return (
    <footer className="field-deep relative isolate mt-24 text-[0.9375rem] leading-relaxed text-mist lg:mt-32">
      <CurveEdge fill="var(--deep)" flip />
      <SkyCanvas viewBox="0 0 1440 500" className="-z-10 opacity-45">
        <Spiral cx={1260} cy={150} r1={170} turns={2} density={3} />
        <HaloStar x={180} y={380} size={0.6} delay={2} />
      </SkyCanvas>
      <Container className="grid gap-12 pt-12 pb-16 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr] lg:pt-16">
        <div>
          <Wordmark
            logo={site.logo}
            name={site.name}
            className="mb-5 text-ink"
          />
          <p className="max-w-xs">{site.footerText}</p>
        </div>

        <nav aria-labelledby="footer-sections">
          <h2 id="footer-sections" className={`${headingClass} font-sans`}>
            Sections
          </h2>
          <ul className="space-y-2.5">
            {sections.map((link) => (
              <li key={link.href}>
                <Link className={linkClass} href={link.href}>
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link className={`${linkClass} text-moon`} href="/inquire">
                Inquire
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className={`${headingClass} font-sans`}>Contact</h2>
          <ul className="space-y-2.5">
            <li>
              <a
                className={`${linkClass} break-all text-ink`}
                href={`mailto:${site.email}`}
              >
                {site.email}
              </a>
            </li>
            <li>{site.location.area}</li>
            <li>{site.location.country}</li>
            {site.social.map((profile) => (
              <li key={profile.href}>
                <a
                  className={linkClass}
                  href={profile.href}
                  rel="me noopener"
                  target="_blank"
                >
                  {profile.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
      <div className="border-t border-ink/8">
        <Container className="py-6 text-[0.8125rem]">
          © {new Date().getFullYear()} {site.name}
        </Container>
      </div>
    </footer>
  );
}
