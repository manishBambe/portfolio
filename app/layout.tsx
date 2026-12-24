import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Providers } from "@/components/ui";
import { site, siteUrl } from "@/lib/content";
import "./globals.css";

const sans = Geist({ subsets: ["latin"], variable: "--font-geist-sans" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

const title = `${site.name} | ${site.role}`;
const description =
  "Final-year CSE (Data Science) student at BIT Durg. Full-stack, AI and government tech projects. Open to SDE internships.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  authors: [{ name: site.name, url: site.github }],
  keywords: [site.name, "SDE intern", "software developer", "portfolio", "React", "Python", "Chhattisgarh"],
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "/", title, description, siteName: site.name },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = { viewportFit: "cover", themeColor: "#07090f", colorScheme: "dark" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: siteUrl,
  jobTitle: site.role,
  email: `mailto:${site.email}`,
  alumniOf: "Bhilai Institute of Technology, Durg",
  sameAs: [site.github, site.linkedin],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`} data-scroll-behavior="smooth">
      <body className="font-sans antialiased">
        {/* Keep animated content visible when JavaScript is off */}
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
