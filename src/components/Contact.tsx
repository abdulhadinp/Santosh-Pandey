"use client";

import { motion } from "framer-motion";
import { socialLinks, EMAIL_PLACEHOLDER } from "@/data/social";

export function Contact() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="py-20 sm:py-28 section-padding">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl"
      >
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-text tracking-tight mb-4">
          Get in Touch
        </h2>
        <p className="text-base sm:text-lg text-text-muted leading-relaxed mb-8">
          For partnerships, speaking, or press inquiries.
        </p>

        {/* Email placeholder */}
        <div className="mb-8 p-4 bg-bg-alt border border-border rounded-sm">
          <p className="text-sm text-accent/70 font-mono">{EMAIL_PLACEHOLDER}</p>
        </div>

        {/* Social links */}
        <div className="flex flex-wrap gap-4">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-border text-sm text-text-muted hover:text-text hover:border-text-muted rounded-sm transition-colors"
            >
              {link.label}
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="7" y1="17" x2="17" y2="7" />
                <polyline points="7 7 17 7 17 17" />
              </svg>
            </a>
          ))}
        </div>

        {/* TODO: Instagram / Facebook / YouTube links — client to confirm */}
      </motion.div>

      {/* Footer bar */}
      <div className="mt-16 pt-6 border-t border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <p className="text-sm text-text-muted">
          &copy; {currentYear} Santosh Pandey. Built with care.
        </p>
        <a
          href="#"
          className="text-sm text-text-muted hover:text-text transition-colors"
        >
          Back to top &uarr;
        </a>
      </div>
    </footer>
  );
}
