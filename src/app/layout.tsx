import type { Metadata } from "next";
import { Space_Grotesk, Inter, Space_Mono } from "next/font/google";
import "./globals.css";
import { business } from "@/lib/business";
import MobileStickyCTA from "@/components/MobileStickyCTA";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "700"],
  display: "swap",
});

const siteUrl = "https://www.valleytrashak.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${business.name} | Junk Removal in Big Lake, AK`,
    template: `%s | ${business.name}`,
  },
  description:
    "Fast, professional junk removal and hauling in Big Lake, Alaska. Furniture, appliance, and garage cleanout removal — get a free quote or call (907) 414-7405.",
  keywords: [
    "junk removal Big Lake AK",
    "junk removal Big Lake Alaska",
    "trash removal Big Lake",
    "furniture removal Big Lake",
    "junk hauling Big Lake",
    "garage cleanout Big Lake",
  ],
  authors: [{ name: business.name }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: business.name,
    title: `${business.name} | Junk Removal in Big Lake, AK`,
    description:
      "Professional junk removal and hauling in Big Lake, AK. Fast quotes, careful crews, no clutter left behind.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: `${business.name} — Big Lake, Alaska`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${business.name} | Junk Removal in Big Lake, AK`,
    description:
      "Professional junk removal and hauling in Big Lake, AK. Fast quotes, careful crews, no clutter left behind.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${siteUrl}/#business`,
    name: business.name,
    description:
      "Professional junk removal and hauling services in Big Lake, Alaska, including furniture, appliance, garage, and yard waste removal.",
    telephone: business.phone,
    email: business.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address.line1,
      addressLocality: "Big Lake",
      addressRegion: "AK",
      postalCode: "99652",
      addressCountry: "US",
    },
    areaServed: {
      "@type": "City",
      name: "Big Lake, Alaska",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: business.rating,
      reviewCount: business.reviewCount,
    },
    priceRange: "$$",
    url: siteUrl,
  };

  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable} ${spaceMono.variable}`}>
      <body className="pb-14 font-body antialiased lg:pb-0">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <MobileStickyCTA />
      </body>
    </html>
  );
}
