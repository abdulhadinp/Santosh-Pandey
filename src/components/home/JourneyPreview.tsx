"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { SectionHeading } from "../SectionHeading";
import { timeline } from "@/data/timeline";
import { ease, viewportOnce } from "@/lib/animations";

const PREVIEW_ITEMS = timeline.slice(-6);

export function JourneyPreview() {
  return (
    <section className="py-20 sm:py-28 bg-bg-alt">
      <div className="section-padding">
        <SectionHeading>The Journey</SectionHeading>

        <div className="relative">
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, ease }}
            className="absolute left-[19px] sm:left-[19px] top-0 bottom-0 w-[2px] bg-gradient-to-b from-accent via-accent/60 to-accent/20 origin-top"
          />

          <div className="space-y-0">
            {PREVIEW_ITEMS.map((entry) => (
              <motion.div
                key={entry.year + entry.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportOnce}
                transition={{ duration: 0.4, ease }}
                className="relative flex items-start gap-4 py-5"
              >
                <div className="absolute left-[14px] top-[26px] z-10">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={viewportOnce}
                    transition={{ duration: 0.3, delay: 0.1, ease }}
                    className="w-[12px] h-[12px] rounded-full bg-accent border-[2px] border-bg-alt shadow-sm shadow-accent/20"
                  />
                </div>
                <div className="ml-10">
                  <span className="inline-block text-xs font-body uppercase tracking-[0.14em] text-accent font-semibold mb-1">
                    {entry.year}
                  </span>
                  <h3 className="font-display text-base font-semibold text-text leading-snug">
                    {entry.title}
                  </h3>
                  <p className="text-sm text-text-muted mt-1 leading-relaxed">
                    {entry.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={viewportOnce}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="mt-8"
        >
          <Link
            href="/journey"
            className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-accent/80 transition-colors group"
          >
            View full timeline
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
