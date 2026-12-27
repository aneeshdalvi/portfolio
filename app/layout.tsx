import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Archivo } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

export const metadata: Metadata = {
  title: "Aneesh Dalvi | Staff Software Engineer",
  description:
    "Staff Software Engineer at Walmart Global Tech building data and AI platforms at enterprise scale. MBA in Strategic Management.",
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
        {children}
        <Analytics />
      </body>
    </html>
  );
}
