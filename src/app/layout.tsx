import type { Metadata } from "next";
import { Galada, Nabla, Syne_Mono } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const nabla = Nabla({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-nabla",
  display: "swap",
});
const galada = Galada({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-galada",
  display: "swap",
});
const syneMono = Syne_Mono({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-syne-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "HackVista 1.0 — Geek Room SRMIST",
    template: "%s — HackVista 1.0",
  },
  description:
    "HackVista 1.0: a free 24-hour national inter-college hackathon on 22–23 January 2027 at SRMIST Delhi-NCR Campus, Ghaziabad.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${nabla.variable} ${galada.variable} ${syneMono.variable}`}>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
