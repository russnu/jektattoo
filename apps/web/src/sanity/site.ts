import { site as defaults, type SiteInfo } from "@/lib/site";
import { sanityFetch } from "./live";
import { SITE_QUERY } from "./queries";
import { urlFor } from "./image";

const platformNames: Record<string, string> = {
  instagram: "Instagram",
  facebook: "Facebook",
  tiktok: "TikTok",
};

export async function getSite(): Promise<SiteInfo> {
  const { data } = await sanityFetch({ query: SITE_QUERY });
  const { settings, social } = data;
  const tagline = settings?.tagline || defaults.tagline;
  const logo = settings?.logo;
  const favicon = settings?.favicon;

  return {
    name: settings?.siteName || defaults.name,
    headline: settings?.headline?.trim() || defaults.headline,
    tagline,
    logo:
      logo?.asset && logo.width && logo.height
        ? {
            src: urlFor(logo).height(144).fit("max").url(),
            width: logo.width,
            height: logo.height,
          }
        : undefined,
    icon: favicon?.asset
      ? urlFor(favicon).width(192).height(192).fit("crop").format("png").url()
      : logo?.asset
        ? urlFor(logo)
            .ignoreImageParams()
            .width(192)
            .height(192)
            .fit("fill")
            .bg("00000000")
            .format("png")
            .url()
        : undefined,
    footerText: settings?.footerText || tagline,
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
