/**
 * Site-wide facts in one place until they come from Sanity Site Settings.
 * Only confirmed values live here; see PRODUCT.md for open questions.
 */

export type SiteInfo = {
  name: string;
  headline: string;
  tagline: string;
  logo?: { src: string; width: number; height: number };
  icon?: string;
  footerText: string;
  email: string;
  location: {
    area: string;
    country: string;
    address?: string;
    mapUrl?: string;
  };
  social: { label: string; href: string }[];
};

export const site = {
  name: "Kuro Tattoo",
  headline: "Custom tattoos",
  tagline: "Custom tattoos, thoughtfully designed for you and your body.",
  email: "jekmnl@gmail.com",
  location: {
    area: "Rosario, Pasig City",
    country: "Philippines",
  },
  /** Profile URLs are not confirmed yet; links render only when set. */
  social: [] as { label: string; href: string }[],
};

export const sections = [
  { href: "/gallery", label: "Gallery" },
  { href: "/booking", label: "Booking" },
  { href: "/artist", label: "Artist" },
  { href: "/aftercare", label: "Aftercare" },
] as const;

/** The real booking sequence (PRD §3.5–3.8). Shared by Home and Booking. */
export const bookingSteps = [
  {
    title: "Inquire",
    body: "Send your idea, placement, size and reference images on Instagram or through the inquiry form.",
  },
  {
    title: "Review and quote",
    body: "The artist reads every request personally and replies with a quote or questions.",
  },
  {
    title: "Deposit",
    body: "Once you agree on the details, the artist personally sends you a QR code for the deposit.",
  },
  {
    title: "Session confirmed",
    body: "After the deposit clears, the artist confirms your date and time by email.",
  },
] as const;
