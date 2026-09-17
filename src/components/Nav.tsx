"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "./ThemeProvider";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
  { label: "About", href: "/about" },
  { label: "Work", href: "/work" },
  { label: "Blog", href: "/blog" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number];

export function Nav() {
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 10);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "backdrop-blur-xl bg-bg/85 border-b border-border shadow-sm shadow-black/5"
            : "bg-transparent border-b border-transparent"
        }`}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="section-padding flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            href="/"
            className="font-display text-lg font-semibold tracking-tight text-text hover:text-accent transition-colors duration-300"
          >
            SP
            <span className="hidden sm:inline">
              <span className="text-text-muted font-normal mx-1.5">/</span>
              <span className="text-sm font-body font-normal text-text-muted">
                Santosh Pandey
              </span>
            </span>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-3.5 py-2 text-sm rounded-lg transition-all duration-200 ${
                  pathname === link.href
                    ? "text-accent font-medium bg-accent/8"
                    : "text-text-muted hover:text-text hover:bg-bg-alt"
                }`}
              >
                {link.label}
              </Link>
            ))}

            <div className="w-px h-5 bg-border mx-2" />

            <button
              onClick={() => window.dispatchEvent(new Event("open-search"))}
              className="p-2 rounded-lg text-text-muted hover:text-text hover:bg-bg-alt transition-all duration-200"
              aria-label="Search"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </button>

            <button
              onClick={toggle}
              className="p-2 rounded-lg text-text-muted hover:text-text hover:bg-bg-alt transition-all duration-200"
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            >
              {theme === "light" ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="5" />
                  <line x1="12" y1="1" x2="12" y2="3" />
                  <line x1="12" y1="21" x2="12" y2="23" />
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                  <line x1="1" y1="12" x2="3" y2="12" />
                  <line x1="21" y1="12" x2="23" y2="12" />
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                </svg>
              )}
            </button>
          </div>

          {/* Mobile buttons */}
          <div className="flex md:hidden items-center gap-1">
            <button
              onClick={() => window.dispatchEvent(new Event("open-search"))}
              className="p-2.5 rounded-lg text-text-muted hover:text-text hover:bg-bg-alt transition-all duration-200"
              aria-label="Search"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </button>
            <button
              onClick={toggle}
              className="p-2.5 rounded-lg text-text-muted hover:text-text hover:bg-bg-alt transition-all duration-200"
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            >
              {theme === "light" ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="5" />
                  <line x1="12" y1="1" x2="12" y2="3" />
                  <line x1="12" y1="21" x2="12" y2="23" />
                </svg>
              )}
            </button>
            <button
              onClick={() => setOpen(!open)}
              className="p-2.5 rounded-lg text-text-muted hover:text-text hover:bg-bg-alt transition-all duration-200"
              aria-label="Toggle menu"
              aria-expanded={open}
            >
              <div className="w-5 h-5 relative flex items-center justify-center">
                <span
                  className={`absolute w-5 h-[1.5px] bg-current rounded-full transition-all duration-300 ${
                    open ? "rotate-45" : "-translate-y-[5px]"
                  }`}
                />
                <span
                  className={`absolute w-5 h-[1.5px] bg-current rounded-full transition-all duration-300 ${
                    open ? "opacity-0 scale-x-0" : "opacity-100"
                  }`}
                />
                <span
                  className={`absolute w-5 h-[1.5px] bg-current rounded-full transition-all duration-300 ${
                    open ? "-rotate-45" : "translate-y-[5px]"
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile fullscreen menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 md:hidden"
          >
            <div className="absolute inset-0 bg-bg/98 backdrop-blur-xl" />

            <div className="relative h-full flex flex-col justify-center px-8 pt-16">
              <nav className="space-y-1">
                {NAV_LINKS.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{
                      duration: 0.4,
                      delay: i * 0.06,
                      ease: EASE,
                    }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={`flex items-center gap-4 py-4 group transition-colors duration-200 ${
                        pathname === link.href
                          ? "text-accent"
                          : "text-text hover:text-accent"
                      }`}
                    >
                      <span
                        className={`w-8 text-right text-xs font-mono ${
                          pathname === link.href
                            ? "text-accent"
                            : "text-text-muted/40"
                        }`}
                      >
                        0{i + 1}
                      </span>
                      <span className="font-display text-3xl sm:text-4xl font-semibold tracking-tight">
                        {link.label}
                      </span>
                      {pathname === link.href && (
                        <motion.div
                          layoutId="mobile-active"
                          className="w-2 h-2 rounded-full bg-accent"
                        />
                      )}
                    </Link>
                  </motion.div>
                ))}
              </nav>

              {/* Bottom section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.4, delay: 0.3, ease: EASE }}
                className="absolute bottom-10 left-8 right-8"
              >
                <div className="flex items-center justify-between border-t border-border pt-6">
                  <p className="text-xs text-text-muted">
                    Press{" "}
                    <kbd className="px-1.5 py-0.5 bg-bg-alt border border-border rounded text-[10px]">
                      &#8984;K
                    </kbd>{" "}
                    to search
                  </p>
                  <div className="flex items-center gap-4">
                    <a
                      href="https://www.linkedin.com/in/santoshpandeynepal/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-text-muted hover:text-accent transition-colors"
                    >
                      LinkedIn
                    </a>
                    <a
                      href="https://x.com/santoshpandey__"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-text-muted hover:text-accent transition-colors"
                    >
                      X
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
