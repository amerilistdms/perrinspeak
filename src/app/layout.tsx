import type { Metadata } from "next";
import { Azeret_Mono, Manrope } from "next/font/google";
import { SiteFrame } from "@/components/site-frame";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

const azeret = Azeret_Mono({
  subsets: ["latin"],
  variable: "--font-azeret",
});

const description =
  "Privately owned residential rentals throughout New York’s Hudson Valley. Quality homes and a straightforward place to call home.";

const siteUrl = "https://www.perrinspeakproperties.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Perrins Peak Properties | Hudson Valley Rentals",
    template: "%s | Perrins Peak Properties",
  },
  description,
  applicationName: "Perrins Peak Properties",
  authors: [{ name: "Perrins Peak LLC" }],
  keywords: [
    "Perrins Peak Properties",
    "Hudson Valley rentals",
    "New York rental homes",
    "residential property management",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Perrins Peak Properties",
    title: "Perrins Peak Properties | Hudson Valley Rentals",
    description,
    images: [
      {
        url: "/images/og.png",
        width: 1200,
        height: 630,
        alt: "Perrins Peak LLC Real Estate Holdings",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Perrins Peak Properties | Hudson Valley Rentals",
    description,
    images: ["/images/og.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  name: "Perrins Peak Properties",
  legalName: "Perrins Peak LLC",
  url: siteUrl,
  telephone: "+1-845-873-8746",
  image: `${siteUrl}/images/og.png`,
  areaServed: "Hudson Valley, New York",
  address: {
    "@type": "PostalAddress",
    addressRegion: "NY",
    addressCountry: "US",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${manrope.variable} ${azeret.variable}`}>
      <body suppressHydrationWarning>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} />
        <SiteFrame>{children}</SiteFrame>
      </body>
    </html>
  );
}
