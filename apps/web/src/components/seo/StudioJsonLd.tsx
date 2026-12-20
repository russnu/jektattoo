import type { SiteInfo } from "@/lib/site";
import { siteUrl } from "@/lib/url";

/** Describes the studio to search engines. Visitors don't see it. */
export default function StudioJsonLd({ site }: { site: SiteInfo }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "TattooParlor",
    name: site.name,
    description: site.tagline,
    url: siteUrl,
    image: site.logo?.src,
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.location.address,
      addressLocality: site.location.area,
      addressCountry: "PH",
    },
    hasMap: site.location.mapUrl,
    sameAs: site.social.map((link) => link.href),
  };

  return (
    <script
      type="application/ld+json"
      // Escaping "<" stops CMS text from closing the script tag.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
