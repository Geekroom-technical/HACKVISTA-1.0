import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "HackVista 1.0 — Geek Room SRMIST",
    template: "%s — HackVista 1.0",
  },
  description:
    "HackVista 1.0: a free 24-hour national inter-college hackathon on 22–23 January 2027 at SRMIST Delhi-NCR Campus, Ghaziabad.",
  icons: {
    icon: [
      "/vendor/windows-95-ui-kit/img/favicon.ico",
      "/vendor/windows-95-ui-kit/img/favicon-32x32.png",
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html data-scroll-behavior="smooth" lang="en">
      <body>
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
