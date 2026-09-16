"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { AnimatedCounter } from "./AnimatedCounter";

const STATS = [
  { label: "Forbes 30 Under 30 Asia", value: "2022" },
  { label: "Companies Co-Founded", value: "2", suffix: "" },
  { label: "Young Leaders, Goal by 2027", value: "1,000" },
  { label: "Country Manager, Yango Nepal", value: "Since 2025" },
];

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

const fadeScale = {
  hidden: { opacity: 0, scale: 0.94 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.8, ease: EASE } },
};

export function Hero() {
  return (
    <section
      className="relative min-h-[100svh] flex flex-col justify-end pt-20 pb-10 sm:pb-16 overflow-hidden"
      aria-label="Hero"
    >
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
        className="section-padding flex-1 flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-16"
      >
        {/* Text content - first on mobile, left on desktop */}
        <div className="flex-1 order-1 lg:order-1 pt-4 lg:pt-0">
          <motion.p
            variants={fadeUp}
            className="text-xs sm:text-sm font-body uppercase tracking-[0.18em] text-accent font-medium mb-5"
          >
            Kathmandu, Nepal &middot; Forbes 30 Under 30 Asia 2022
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="font-display text-[2.25rem] sm:text-5xl lg:text-6xl xl:text-[4.5rem] font-semibold leading-[1.06] tracking-[-0.02em] text-text max-w-2xl"
          >
            Building the businesses and leaders that will define Nepal&rsquo;s
            next decade.
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-6 text-base sm:text-[1.125rem] text-text-muted leading-[1.7] max-w-xl"
          >
            Santosh Pandey leads Yango&rsquo;s ride-hailing business in Nepal,
            co-founded two of the country&rsquo;s best-known consumer brands, and
            is training the next generation of Nepali political leaders, all
            before turning 30.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
            <a
              href="#journey"
              className="group inline-flex items-center gap-2 px-6 py-3 bg-accent text-white text-sm font-medium rounded-sm hover:bg-accent/90 transition-all duration-300"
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
                className="transition-transform duration-300 group-hover:translate-y-0.5"
              >
                <line x1="12" y1="5" x2="12" y2="19" />
                <polyline points="19 12 12 19 5 12" />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/in/santoshpandeynepal/"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-6 py-3 border border-border text-text-muted text-sm font-medium rounded-sm hover:border-accent hover:text-accent transition-all duration-300"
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
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              >
                <line x1="7" y1="17" x2="17" y2="7" />
                <polyline points="7 7 17 7 17 17" />
              </svg>
            </a>
          </motion.div>
        </div>

        {/* Portrait - second on mobile, right on desktop */}
        <motion.div
          variants={fadeScale}
          className="w-full max-w-sm mx-auto lg:mx-0 lg:w-[380px] xl:w-[440px] shrink-0 order-2 lg:order-2"
        >
          <div className="aspect-[3/4] rounded-md overflow-hidden shadow-2xl shadow-black/10">
            <Image
              src="/images/portrait.jpg"
              alt="Santosh Pandey speaking on stage"
              width={880}
              height={1173}
              priority
              className="w-full h-full object-cover object-top"
            />
          </div>
        </motion.div>
      </motion.div>

      {/* Stat strip */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.7, ease: EASE }}
        className="section-padding mt-10 sm:mt-14"
      >
        <div className="border-t border-border pt-7 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.8 + i * 0.1,
                ease: EASE,
              }}
            >
              <div className="font-display text-xl sm:text-2xl font-semibold text-text">
                <AnimatedCounter value={stat.value} />
              </div>
              <p className="text-xs sm:text-sm text-text-muted mt-1.5 leading-snug">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
