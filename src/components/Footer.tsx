"use client";

import Link from "next/link";
import { socialLinks } from "@/data/social";

const FOOTER_LINKS = [
  { label: "About", href: "/about" },
  { label: "Work", href: "/work" },
  { label: "Blog", href: "/blog" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-bg-alt/50">
      <div className="section-padding py-12 sm:py-16">
        <div className="grid sm:grid-cols-3 gap-8 sm:gap-12">
          {/* Brand */}
          <div>
            <Link
              href="/"
              className="font-display text-lg font-semibold text-text"
            >
              Santosh Pandey
            </Link>
            <p className="text-sm text-text-muted mt-2 leading-relaxed max-w-xs">
              Entrepreneur, business leader, and civic advocate building the
              systems that will define Nepal&apos;s next decade.
            </p>
          </div>

          {/* Pages */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-text-muted mb-3">
              Pages
            </p>
            <nav className="flex flex-col gap-2">
              {FOOTER_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-text-muted hover:text-accent transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Social */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-text-muted mb-3">
              Connect
            </p>
            <nav className="flex flex-col gap-2">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-text-muted hover:text-accent transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="text-xs text-text-muted">
            &copy; {currentYear} Santosh Pandey. All rights reserved.
          </p>
          <p className="text-xs text-text-muted/60">
            Press{" "}
            <kbd className="px-1.5 py-0.5 bg-surface border border-border rounded text-[10px]">
              &#8984;K
            </kbd>{" "}
            to navigate
          </p>
        </div>
      </div>
    </footer>
  );
}
