import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://jessejesse.com"),
  title: "Jesse Roper — IT & Networking Engineer · Full-Stack Developer",
  description:
    "Personal site of Jesse Roper (@Lightfighter719 / JRS Developments). Full-stack Next.js developer, networking & IT engineer, and creator of jessejesse.com.",
  keywords: [
    "Jesse Roper",
    "Lightfighter719",
    "JRS Developments",
    "jessejesse.com",
    "Next.js",
    "Cloudflare Workers",
    "Web Developer",
    "Networking",
  ],
  openGraph: {
    url: "https://jessejesse.com",
    siteName: "JesseJesse.com",
    title: "Jesse Roper — Developer & IT Engineer",
    description:
      "Building fast web apps, Cloudflare Workers edge tools, and resilient infrastructure. Connect via @Lightfighter719 on X or LinkedIn.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    creator: "@Lightfighter719",
    title: "Jesse Roper (@Lightfighter719)",
    description:
      "IT & Networking Engineer · Full-Stack Next.js Developer · JRS Developments",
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
      </head>
      <body className="min-h-full flex flex-col">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
