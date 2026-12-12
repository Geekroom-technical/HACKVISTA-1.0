"use client";

import Image from "next/image";
import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div>
          <Link aria-label="HackVista 1.0 home" className="wordmark footer-mark" href="/">
            <Image
              alt=""
              aria-hidden="true"
              className="wordmark-icon"
              height={24}
              src="/vendor/windows-95-ui-kit/img/favicon-32x32.png"
              width={24}
            />
            <span className="wordmark-name">HACKVISTA</span>
            <span className="wordmark-version">1.0</span>
          </Link>
          <p>Organised by Geek Room · SRMIST Delhi-NCR</p>
          <p>Ghaziabad, Uttar Pradesh · 22–23 January 2027</p>
          <p><a href="mailto:contact@geekroom-srmist.co.in">contact@geekroom-srmist.co.in</a></p>
        </div>
        <div className="footer-links">
          <Link href="/about">About</Link>
          <Link href="/tracks">Tracks</Link>
          <Link href="/schedule">Schedule</Link>
          <Link href="/prizes">Prizes</Link>
          <Link href="/sponsors">Sponsors</Link>
          <Link href="/faq">FAQ</Link>
          <Link href="/logistics">Event logistics</Link>
          <Link href="/code-of-conduct">Code of conduct</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/contact">Contact</Link>
        </div>
      </div>
      <div className="footer-bottom">
        <button
          className="taskbar-start"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Go to top"
        >
          Start
        </button>
        <span>HACKVISTA 1.0 · 22–23 JANUARY 2027</span>
        <span>GEEK ROOM SRMIST</span>
      </div>
    </footer>
  );
}
