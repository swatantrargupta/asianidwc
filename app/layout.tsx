import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_PHONE_HREF,
} from "@/src/lib/contact";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "ASIAN IDWC | Thoughtful homes, built to last",
    template: "%s | ASIAN IDWC",
  },
  description:
    "Thoughtful interior design, reliable waterproofing and quality construction, all under one roof.",
  openGraph: {
    title: "ASIAN IDWC | Thoughtful homes, built to last",
    description:
      "Thoughtful interior design, reliable waterproofing and quality construction, all under one roof.",
    type: "website",
  },
};

function BrandMark() {
  return (
    <Link aria-label="ASIAN IDWC home" className="brand" href="/">
      <span className="brand-mark">A<span>.</span></span>
      <span className="brand-name">
        ASIAN <strong>IDWC</strong>
        <small>INTERIORS · DESIGN · BUILD</small>
      </span>
    </Link>
  );
}

function Header() {
  return (
    <>
      <div className="announcement">
        <span>Thoughtfully made spaces. Expertly protected homes.</span>
        <a href={`tel:${CONTACT_PHONE_HREF}`}>Let&apos;s talk <span aria-hidden="true">↗</span></a>
      </div>
      <header className="site-header">
        <div className="header-inner">
          <BrandMark />
          <nav aria-label="Main navigation" className="main-nav">
            <Link href="/#services">What we do</Link>
            <Link href="/gallery">Our work</Link>
            <Link href="/#approach">Our approach</Link>
            <Link href="/#about">About us</Link>
          </nav>
          <a className="button button-dark header-cta" href={`mailto:${CONTACT_EMAIL}`}>
            Get in touch <span aria-hidden="true">↗</span>
          </a>
          <a aria-label="Call ASIAN IDWC" className="mobile-call" href={`tel:${CONTACT_PHONE_HREF}`}>
            Call us
          </a>
          <details className="mobile-menu">
            <summary aria-label="Toggle navigation"><span /><span /><span /></summary>
            <nav aria-label="Mobile navigation">
              <Link href="/#services">What we do</Link>
              <Link href="/gallery">Our work</Link>
              <Link href="/#approach">Our approach</Link>
              <Link href="/#about">About us</Link>
              <a href={`mailto:${CONTACT_EMAIL}`}>Get in touch ↗</a>
            </nav>
          </details>
        </div>
      </header>
    </>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div>
          <BrandMark />
          <p className="footer-intro">
            Thoughtful interiors, expert waterproofing and dependable
            construction, made personal.
          </p>
        </div>
        <div className="footer-links">
          <span className="eyebrow">EXPLORE</span>
          <Link href="/#services">Our services</Link>
          <Link href="/gallery">Project gallery</Link>
          <Link href="/#approach">Our approach</Link>
        </div>
        <div className="footer-links">
          <span className="eyebrow">SAY HELLO</span>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          <a href={`tel:${CONTACT_PHONE_HREF}`}>{CONTACT_PHONE}</a>
          <span>Serving homes across your city</span>
        </div>
        <a className="footer-top" href="#top" aria-label="Back to top">
          ↑
        </a>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} ASIAN IDWC. All rights reserved.</span>
        <span>Designed for better living.</span>
      </div>
    </footer>
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body id="top">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
