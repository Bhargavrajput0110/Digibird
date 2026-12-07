import type { Metadata } from "next";
import { Inter_Tight, Chivo_Mono } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import DigibirdCursor from "@/components/ui/DigibirdCursor";

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-inter-tight",
  display: "swap",
});

const chivoMono = Chivo_Mono({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-chivo-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://digibird.in"),
  title: "digibird.in — Social Media, Shoots & Design Agency",
  description:
    "Digibird.in brings strategy, shoots and design under one roof. Eight years, 120+ brands and 3000+ reels later, we help brands take off.",
  keywords: [
    "Digibird",
    "Social Media Agency",
    "Brand Shoots",
    "Creative Design Agency",
    "Reels Production",
    "Brand Strategy",
  ],
  openGraph: {
    title: "digibird.in — We help brands take off.",
    description:
      "Social Media, Shoots & Design Agency. Strategy, shoots and design under one roof.",
    type: "website",
    siteName: "digibird.in",
    url: "https://digibird.in",
  },
  twitter: {
    card: "summary_large_image",
    title: "digibird.in — We help brands take off.",
    description:
      "Social Media, Shoots & Design Agency. Strategy, shoots and design under one roof.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${interTight.variable} ${chivoMono.variable}`}>
      <body className="min-h-screen bg-[#F4EFE9] text-[#464645] antialiased">
        <SmoothScrollProvider>
          <DigibirdCursor />
          <div className="relative flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
