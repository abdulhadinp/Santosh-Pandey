"use client";

import { motion } from "framer-motion";
import { AnimatedCounter } from "./AnimatedCounter";

const STATS = [
  { label: "Forbes 30 Under 30 Asia", value: "2022" },
  { label: "Companies Co-Founded", value: "2", suffix: "" },
  { label: "Young Leaders — Goal by 2027", value: "1,000" },
  { label: "Country Manager, Yango Nepal", value: "Since 2025" },
];

export function Hero() {
  return (
    <section
      className="relative min-h-[90vh] flex flex-col justify-end pt-20 pb-12 sm:pb-16"
      aria-label="Hero"
    >
      <div className="section-padding flex-1 flex flex-col lg:flex-row items-end lg:items-center gap-10 lg:gap-16">
        {/* Portrait placeholder */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="w-full lg:w-[380px] xl:w-[440px] shrink-0 order-1 lg:order-2"
        >
          <div className="aspect-[3/4] bg-bg-alt border border-border rounded-sm flex items-center justify-center">
            <p className="text-text-muted text-sm text-center px-6 leading-relaxed">
              [Portrait — Santosh Pandey]
              <br />
              <span className="text-xs mt-1 block">
                Supply: professional portrait photo, min 800×1067px
              </span>
              <br />
              <span className="text-xs block">
                Path: public/images/portrait.jpg
              </span>
            </p>
          </div>
        </motion.div>

        {/* Text content */}
        <div className="flex-1 order-2 lg:order-1 pb-6">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-xs sm:text-sm font-body uppercase tracking-[0.15em] text-text-muted mb-4"
          >
            Kathmandu, Nepal &middot; Forbes 30 Under 30 Asia 2022
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-[4.25rem] font-semibold leading-[1.08] tracking-tight text-text max-w-2xl"
          >
            Building the businesses and leaders that will define Nepal&rsquo;s next
            decade.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="mt-6 text-base sm:text-lg text-text-muted leading-relaxed max-w-xl"
          >
            Santosh Pandey leads Yango&rsquo;s ride-hailing business in Nepal,
            co-founded two of the country&rsquo;s best-known consumer brands, and is
            training the next generation of Nepali political leaders — all before
            turning 30.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <a
              href="#journey"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent text-white text-sm font-medium rounded-sm hover:bg-accent/90 transition-colors"
            >
              Read the journey
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="12" y1="5" x2="12" y2="19" />
                <polyline points="19 12 12 19 5 12" />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/in/santoshpandeynepal/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 border border-border text-text-muted text-sm font-medium rounded-sm hover:border-text-muted hover:text-text transition-colors"
            >
              Connect on LinkedIn
              <svg
                width="13"
                height="13"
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
          </motion.div>
        </div>
      </div>

      {/* Stat strip */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.65 }}
        className="section-padding mt-8 sm:mt-12"
      >
        <div className="border-t border-border pt-6 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {STATS.map((stat) => (
            <div key={stat.label}>
              <div className="font-display text-xl sm:text-2xl font-semibold text-text">
                <AnimatedCounter value={stat.value} />
              </div>
              <p className="text-xs sm:text-sm text-text-muted mt-1 leading-snug">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
