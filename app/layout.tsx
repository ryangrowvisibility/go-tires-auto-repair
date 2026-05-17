import type { Metadata } from "next";
import { Zilla_Slab, Albert_Sans, Spline_Sans_Mono } from "next/font/google";
import "./globals.css";

const zilla = Zilla_Slab({
  variable: "--font-zilla",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const albert = Albert_Sans({
  variable: "--font-albert",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const spline = Spline_Sans_Mono({
  variable: "--font-spline",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://go-tires-auto-repair.vercel.app"),
  title: "Go-Tires Auto Repair | Family Tire Shop in South Sacramento Since 1994",
  description:
    "A 31-year family-owned tire and auto repair shop on Stockton Blvd, South Sacramento. Tires, alignment, brakes, flat repair, oil changes and general auto repair. 5.0 stars across 70 reviews.",
  openGraph: {
    title: "Go-Tires Auto Repair | South Sacramento Tire Shop Since 1994",
    description:
      "Fair prices, fast service, 31 years on Stockton Blvd. The no-frills family tire shop South Sacramento trusts. 5.0 stars, 70 reviews.",
    type: "website",
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  name: "Go-Tires Auto Repair",
  description:
    "Family-owned tire and auto repair shop on Stockton Blvd in South Sacramento, in operation since 1994.",
  telephone: "+1-916-455-9434",
  foundingDate: "1994",
  address: {
    "@type": "PostalAddress",
    streetAddress: "4007 Stockton Blvd",
    addressLocality: "Sacramento",
    addressRegion: "CA",
    postalCode: "95820",
    addressCountry: "US",
  },
  url: "https://go-tires-auto-repair.vercel.app",
  areaServed: "South Sacramento, CA",
  openingHours: "Mo-Sa 09:00-17:00",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "70",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${zilla.variable} ${albert.variable} ${spline.variable} antialiased`}
    >
      <body className="gt-grain min-h-[100dvh]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
