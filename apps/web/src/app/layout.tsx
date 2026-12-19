import type { Metadata, Viewport } from "next";
import { Gloock, Schibsted_Grotesk } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MobileInquireBar from "@/components/layout/MobileInquireBar";
import { getSite } from "@/sanity/site";
import { SanityLive } from "@/sanity/live";

const gloock = Gloock({
  variable: "--font-gloock",
  subsets: ["latin"],
  weight: "400",
});

const schibsted = Schibsted_Grotesk({
  variable: "--font-schibsted",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return {
    title: { default: site.name, template: `%s | ${site.name}` },
    description: site.tagline,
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
      className={`${gloock.variable} ${schibsted.variable} h-full antialiased`}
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
