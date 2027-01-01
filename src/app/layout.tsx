import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import { buildStructuredDataGraph, OG_IMAGE_URL, serializeJsonLd, SITE_URL } from "@/lib/seo";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "dark light",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#090b0f" },
    { media: "(prefers-color-scheme: light)", color: "#f6f7f9" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Jesse Roper — IT & Networking Engineer · Full-Stack Developer",
    template: "%s | Jesse Roper",
  },
  description:
    "Jesse Roper (@Lightfighter719) — Colorado IT & networking engineer, CompTIA Tech+ certified veteran, and Next.js + Cloudflare Workers developer at JRS Developments.",
  applicationName: "JesseJesse.com",
  authors: [{ name: "Jesse Roper", url: SITE_URL }],
  creator: "Jesse Roper",
  publisher: "JRS Developments",
  category: "technology",
  keywords: [
    "Jesse Roper",
    "Lightfighter719",
    "JRS Developments",
    "jessejesse.com",
    "IT and Networking Engineer",
    "Full-Stack Web Developer",
    "Colorado Springs Developer",
    "Next.js Developer",
    "Cloudflare Workers",
    "CompTIA Tech+",
    "IPv4 CIDR Calculator",
    "Veteran Benefits Secrets Unlocked",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-round-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-round-64x64.png", sizes: "64x64", type: "image/png" },
      { url: "/icon-round-196x196.png", sizes: "196x196", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/manifest.webmanifest",
  openGraph: {
    type: "profile",
    firstName: "Jesse",
    lastName: "Roper",
    username: "Lightfighter719",
    locale: "en_US",
    url: `${SITE_URL}/`,
    siteName: "JesseJesse.com",
    title: "Jesse Roper — IT & Networking Engineer · Full-Stack Developer",
    description:
      "Building fast Next.js web apps, Cloudflare Workers edge tools, and resilient network infrastructure from Colorado. Connect via @Lightfighter719 or LinkedIn.",
    images: [
      {
        url: OG_IMAGE_URL,
        width: 1200,
        height: 630,
        alt: "Jesse Roper — IT & Networking Engineer · Full-Stack Developer (JesseJesse.com)",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@Lightfighter719",
    creator: "@Lightfighter719",
    title: "Jesse Roper (@Lightfighter719) — Developer & IT Engineer",
    description:
      "Colorado IT & networking engineer, CompTIA Tech+ veteran, and Next.js + Cloudflare Workers developer at JRS Developments.",
    images: [
      {
        url: OG_IMAGE_URL,
        alt: "Jesse Roper — IT & Networking Engineer · Full-Stack Developer (JesseJesse.com)",
      },
    ],
  },
};

const themeInitScript = `
(function() {
  try {
    var saved = window.localStorage.getItem('jr-theme');
    var theme = (saved === 'light' || saved === 'dark') ? saved : 'dark';
    document.documentElement.dataset.theme = theme;
  } catch (e) {
    document.documentElement.dataset.theme = 'dark';
  }
})();
`;

const jsonLd = serializeJsonLd(buildStructuredDataGraph());

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
