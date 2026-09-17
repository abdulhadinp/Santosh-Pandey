"use client";

import { motion } from "framer-motion";
import { socialLinks, EMAIL } from "@/data/social";
import { fadeUp, stagger, viewportOnce, ease } from "@/lib/animations";

export function Contact() {
  return (
    <section id="contact" className="pt-12 sm:pt-16 pb-20 sm:pb-28 section-padding">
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

        <motion.a
          variants={fadeUp}
          href={`mailto:${EMAIL}`}
          className="group inline-flex items-center gap-2.5 mb-8 text-base sm:text-lg font-medium text-accent hover:text-accent/80 transition-all duration-300"
        >
          <span className="border-b border-accent/30 group-hover:border-accent transition-colors duration-300">
            {EMAIL}
          </span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-300 group-hover:translate-x-0.5">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
            <polyline points="22,6 12,13 2,6" />
          </svg>
        </motion.a>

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
              className="group inline-flex items-center gap-2 px-5 py-2.5 border border-border bg-surface text-sm text-text-muted hover:text-accent hover:border-accent/40 hover:shadow-md hover:-translate-y-0.5 rounded-lg transition-all duration-300"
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
      </motion.div>
    </section>
  );
}
