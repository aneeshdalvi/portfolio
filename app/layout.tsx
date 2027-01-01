import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Archivo } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

const title = "Aneesh Dalvi | Staff Software Engineer";
const description =
  "Staff Software Engineer at Walmart Global Tech building data and AI platforms at enterprise scale. MBA in Strategic Management.";
const siteUrl = "https://aneeshdalvi.vercel.app";
const ogImage = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: "Aneesh Dalvi, Staff Software Engineer at Walmart Global Tech",
  type: "image/png",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: "Aneesh Dalvi",
    type: "website",
    locale: "en_US",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [ogImage],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`scroll-smooth ${archivo.variable} h-full antialiased`}
    >
      {/* suppressHydrationWarning: browser extensions (password managers,
          Grammarly, etc.) inject style/class attrs onto <body> before React
          hydrates, which otherwise logs a false-positive mismatch in dev.
          Only suppresses this one element's attributes, not its children. */}
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        {/* Keyboard users can jump the sticky header. */}
        <a
          href="#projects"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-background focus:px-3 focus:py-2"
        >
          Skip to content
        </a>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
