import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Source_Sans_3, Source_Serif_4 } from "next/font/google";
import { STUDIO_CONFIG } from "@/lib/site-config";
import "./globals.css";

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-source-sans",
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-source-serif",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#f7f5f0",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(STUDIO_CONFIG.siteUrl),
  title: {
    default: `${STUDIO_CONFIG.name} | Website, CRM & Custom Software Development`,
    template: `%s | ${STUDIO_CONFIG.name}`,
  },
  description:
    "Lirox Studio builds business websites, custom CRM platforms, web applications, and software solutions for businesses and startups.",
  openGraph: {
    title: `${STUDIO_CONFIG.name} | Website, CRM & Custom Software Development`,
    description:
      "Lirox Studio builds business websites, custom CRM platforms, web applications, and software solutions for businesses and startups.",
    type: "website",
    siteName: STUDIO_CONFIG.name,
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: STUDIO_CONFIG.name,
  url: STUDIO_CONFIG.siteUrl,
  email: STUDIO_CONFIG.email,
  telephone: `+${STUDIO_CONFIG.whatsappNumber}`,
  description: STUDIO_CONFIG.positioning,
  founder: {
    "@type": "Person",
    name: STUDIO_CONFIG.founderName,
  },
  sameAs: [STUDIO_CONFIG.githubUrl],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${sourceSans.variable} ${sourceSerif.variable} ${ibmPlexMono.variable}`}
    >
      <body className="min-h-screen bg-[#f7f5f0] text-[#161614] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c"),
          }}
        />
        <a
          href="#main-content"
          className="visually-hidden fixed left-4 top-4 z-[200] bg-[#182d26] px-4 py-2 text-sm text-[#f7f5f0]"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
