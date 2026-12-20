import type { Metadata, Viewport } from "next";
import { Gloock, Jost } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MobileInquireBar from "@/components/layout/MobileInquireBar";
import { getSite } from "@/sanity/site";
import { SanityLive } from "@/sanity/live";
import { siteUrl } from "@/lib/url";

const gloock = Gloock({
  variable: "--font-gloock",
  subsets: ["latin"],
  weight: "400",
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: `${site.name} | Custom Tattoos in ${site.location.area}`,
      template: `%s | ${site.name}`,
    },
    description: site.tagline,
    openGraph: { siteName: site.name, type: "website", locale: "en_PH" },
    icons: { icon: site.icon ?? "/favicon.ico", apple: site.icon },
  };
}

export const viewport: Viewport = {
  themeColor: "#0a1030",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const site = await getSite();
  return (
    <html
      lang="en"
      className={`${gloock.variable} ${jost.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="sr-only z-50 rounded-full bg-moon px-5 py-3 text-sm font-semibold text-midnight focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <Header site={site} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer site={site} />
        <MobileInquireBar />
        <SanityLive />
      </body>
    </html>
  );
}
