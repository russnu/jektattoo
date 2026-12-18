import { site as defaults, type SiteInfo } from "@/lib/site";
import { sanityFetch } from "./live";
import { SITE_QUERY } from "./queries";

const platformNames: Record<string, string> = {
  instagram: "Instagram",
  facebook: "Facebook",
  tiktok: "TikTok",
};

export async function getSite(): Promise<SiteInfo> {
  const { data } = await sanityFetch({ query: SITE_QUERY });
  const { settings, social } = data;

  return {
    name: settings?.siteName || defaults.name,
    tagline: defaults.tagline,
    footerText: settings?.footerText || defaults.tagline,
    email: settings?.email || defaults.email,
    location: {
      area: settings?.location?.city || defaults.location.area,
      country: defaults.location.country,
      address: settings?.location?.address || undefined,
      mapUrl: settings?.location?.mapUrl || undefined,
    },
    social: (social ?? []).flatMap(({ platform, label, url }) =>
      url
        ? [
            {
              label: platformNames[platform ?? ""] ?? label ?? "Profile",
              href: url,
            },
          ]
        : [],
    ),
  };
}
