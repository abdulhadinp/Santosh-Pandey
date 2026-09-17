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
              className="group font-display text-lg font-semibold text-text"
            >
              <span className="border-b-2 border-transparent group-hover:border-accent transition-colors duration-300">
                Santosh Pandey
              </span>
            </Link>
            <p className="text-sm text-text-muted mt-3 leading-relaxed max-w-xs">
              Entrepreneur, business leader, and civic advocate building the
              systems that will define Nepal&apos;s next decade.
            </p>
          </div>

          {/* Pages */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-text-muted mb-3">
              Pages
            </p>
            <nav className="flex flex-col gap-2.5">
              {FOOTER_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-text-muted hover:text-accent hover:translate-x-0.5 transition-all duration-300 w-fit"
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
            <nav className="flex flex-col gap-2.5">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-sm text-text-muted hover:text-accent transition-all duration-300 w-fit"
                >
                  {link.label}
                  <svg
                    width="10"
                    height="10"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-y-0.5 translate-x-0.5"
                  >
                    <line x1="7" y1="17" x2="17" y2="7" />
                    <polyline points="7 7 17 7 17 17" />
                  </svg>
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
            <kbd className="px-1.5 py-0.5 bg-surface border border-border rounded text-[10px] shadow-[0_1px_0_1px_var(--border)]">
              &#8984;K
            </kbd>{" "}
            to navigate
          </p>
        </div>
      </div>
    </footer>
  );
}
