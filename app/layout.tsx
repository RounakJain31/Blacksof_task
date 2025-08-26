import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ReactNode } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Supreme Group",
  description: "Engineering. Procurement. Construction. Excellence at scale.",
  icons: [{ rel: "icon", url: "/favicon.ico" }],
  openGraph: {
    title: "Supreme Group",
    description: "Engineering. Procurement. Construction. Excellence at scale.",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
    type: "website"
  }
};

export const viewport: Viewport = { themeColor: "#1e4ff5" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 bg-white text-black rounded-md px-3 py-2 shadow">
          Skip to content
        </a>
        <Header />
        <main id="main" className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
