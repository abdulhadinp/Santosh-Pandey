"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { recognition, pressOutlets } from "@/data/recognition";
import { fadeUp, fadeIn, stagger, viewportOnce, ease } from "@/lib/animations";
import { SectionHeading } from "../SectionHeading";

export function RecognitionStrip() {
  return (
    <section className="py-20 sm:py-28 bg-bg-alt">
      <div className="section-padding">
        <SectionHeading>Recognition</SectionHeading>

        <motion.div
          variants={stagger(0)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5"
        >
          {recognition.map((item) => (
            <motion.div
              key={item.title}
              variants={fadeUp}
              className="group relative border border-transparent hover:border-border/60 bg-transparent hover:bg-surface rounded-lg pl-5 pr-4 py-4 border-l-[3px] border-l-accent/30 hover:border-l-accent hover:card-shadow-hover hover:-translate-y-0.5 transition-all duration-400"
            >
              <p className="text-xs font-body uppercase tracking-[0.14em] text-accent font-semibold">
                {item.year}
              </p>
              <h3 className="font-display text-base sm:text-lg font-semibold text-text mt-1 leading-snug">
                {item.title}
              </h3>
              {item.detail && (
                <p className="text-sm text-text-muted mt-1">{item.detail}</p>
              )}
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          variants={fadeIn}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-40px" }}
          className="mt-14 pt-8 border-t border-border"
        >
          <p className="text-xs font-body uppercase tracking-[0.18em] text-text-muted mb-6">
            As seen in
          </p>
          <div className="flex flex-wrap items-center gap-x-10 gap-y-4">
            {pressOutlets.map((outlet, i) => (
              <motion.span
                key={outlet}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08, ease }}
                className="font-display text-lg sm:text-xl font-semibold text-text/25 hover:text-accent/70 transition-colors duration-400 select-none cursor-default"
              >
                {outlet}
              </motion.span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={viewportOnce}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="mt-8"
        >
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-accent/80 transition-colors group"
          >
            View all work & recognition
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-300 group-hover:translate-x-1">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
