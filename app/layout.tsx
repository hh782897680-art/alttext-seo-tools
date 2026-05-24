import type { Metadata } from "next";
import { ImageIcon } from "lucide-react";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://alttextseotools.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Free Alt Text Generator - AltText SEO Tools",
    template: "%s | AltText SEO Tools"
  },
  description:
    "Generate clean alt text for product images, blog images, screenshots, and website assets.",
  alternates: {
    canonical: "/"
  },
  openGraph: {
    title: "AltText SEO Tools",
    description: "Free alt text generator for product images, blog images, Shopify, and WordPress.",
    url: siteUrl,
    siteName: "AltText SEO Tools",
    type: "website"
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div className="site-shell">
          <header className="topbar">
            <nav className="nav" aria-label="Primary navigation">
              <a className="brand-lockup" href="/">
                <span className="brand-mark" aria-hidden="true">
                  <ImageIcon size={19} strokeWidth={2.4} />
                </span>
                <span>AltText SEO Tools</span>
              </a>
              <div className="nav-links">
                <a href="/#generator">Generator</a>
                <a href="/#toolkit">Toolkit</a>
                <a href="/blog">Blog</a>
                <a href="/#faq">FAQ</a>
                <a href="/pricing">Pricing</a>
                <a className="nav-cta" href="/#generator">
                  Try free
                </a>
              </div>
            </nav>
          </header>
          {children}
          <footer className="footer">
            <div className="footer-inner">
              <span>© {new Date().getFullYear()} AltText SEO Tools</span>
              <span>Alt text tools for websites, stores, and content teams.</span>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
