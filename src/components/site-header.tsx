import Image from "next/image";
import Link from "next/link";

const links = [
  { href: "/about", label: "About" },
  { href: "/tracks", label: "Tracks" },
  { href: "/schedule", label: "Schedule" },
  { href: "/prizes", label: "Prizes" },
  { href: "/sponsors", label: "Sponsors" },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link aria-label="HackVista 1.0 home" className="wordmark" href="/">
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
        <nav aria-label="Main navigation" className="desktop-nav">
          {links.map((link) => (
            <Link href={link.href} key={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>
        <Link className="button btn btn-primary header-cta" href="/register">
          <span className="btn-text">Register</span>
          <span aria-hidden="true">↗</span>
        </Link>
        <details className="mobile-menu">
          <summary aria-label="Open navigation menu">Menu <span>+</span></summary>
          <nav aria-label="Mobile navigation">
            {links.map((link) => (
              <Link href={link.href} key={link.href}>
                {link.label}
              </Link>
            ))}
            <Link href="/register">Register ↗</Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
