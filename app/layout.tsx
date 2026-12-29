import type { Metadata } from "next";
import { PressFeedback } from "@/components/press-feedback";
import "./globals.css";
import "./typography.css";
import "./scrollbars.css";
import "./showcase.css";
import "./project-tilt.css";
import "./project-cards.css";
import "./interactions.css";
import "./open-source.css";
export const metadata: Metadata = {
  metadataBase: new URL("https://lalitwagh-website.vercel.app"),
  title: "Lalit Wagh — Developer & Builder",
  description:
    "Full-stack products, real-time experiences, and AI-powered tools. Explore the work of Lalit Wagh.",
  alternates: {
    canonical: "https://lalitwagh-website.vercel.app/",
  },
  openGraph: {
    title: "Lalit Wagh — Developer & Builder",
    description: "Products with purpose. Systems with depth.",
    url: "https://lalitwagh-website.vercel.app/",
    type: "website",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Lalit Wagh — Software Engineer & Builder",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lalit Wagh — Developer & Builder",
    description: "Products with purpose. Systems with depth.",
    images: ["/og.png"],
  },
  robots: { index: true, follow: true },
};
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Lalit Wagh",
  url: "https://lalitwagh-website.vercel.app/",
  jobTitle: "Software Engineer",
  sameAs: [
    "https://github.com/LalitWagh34",
    "https://www.linkedin.com/in/lalit-wagh-862721248/",
    "https://leetcode.com/u/Lalit2804/",
  ],
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <PressFeedback />
        {children}
      </body>
    </html>
  );
}
