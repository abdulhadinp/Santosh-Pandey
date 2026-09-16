"use client";

import { motion } from "framer-motion";
import { socialLinks, EMAIL_PLACEHOLDER } from "@/data/social";
import { fadeUp, stagger, viewportOnce, ease } from "@/lib/animations";

export function Contact() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="py-20 sm:py-28 section-padding">
      <motion.div
        variants={stagger(0)}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="max-w-2xl"
      >
        <motion.h2
          variants={fadeUp}
          className="font-display text-3xl sm:text-4xl font-semibold text-text tracking-tight mb-4"
        >
          Get in Touch
        </motion.h2>
        <motion.p
          variants={fadeUp}
          className="text-base sm:text-lg text-text-muted leading-relaxed mb-8"
        >
          For partnerships, speaking, or press inquiries.
        </motion.p>

        {/* Email placeholder */}
        <motion.div
          variants={fadeUp}
          className="mb-8 p-4 bg-bg-alt border border-border rounded-md"
        >
          <p className="text-sm text-accent/70 font-mono">{EMAIL_PLACEHOLDER}</p>
        </motion.div>

        {/* Social links */}
        <motion.div variants={fadeUp} className="flex flex-wrap gap-3">
          {socialLinks.map((link, i) => (
            <motion.a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.3 + i * 0.08, ease }}
              className="group inline-flex items-center gap-2 px-5 py-2.5 border border-border text-sm text-text-muted hover:text-accent hover:border-accent rounded-md transition-all duration-300"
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
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              >
                <line x1="7" y1="17" x2="17" y2="7" />
                <polyline points="7 7 17 7 17 17" />
              </svg>
            </motion.a>
          ))}
        </motion.div>

        {/* TODO: Instagram / Facebook / YouTube links, client to confirm */}
      </motion.div>

      {/* Footer bar */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mt-16 pt-6 border-t border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
      >
        <p className="text-sm text-text-muted">
          &copy; {currentYear} Santosh Pandey. Built with care.
        </p>
        <a
          href="#"
          className="text-sm text-text-muted hover:text-accent transition-colors duration-300"
        >
          Back to top &uarr;
        </a>
      </motion.div>
    </footer>
  );
}
