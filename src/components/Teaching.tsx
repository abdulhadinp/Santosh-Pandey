"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { teaching } from "@/data/teaching";
import { fadeUp, stagger, viewportOnce } from "@/lib/animations";

export function Teaching() {
  return (
    <section id="teaching" className="py-20 sm:py-28 section-padding">
      <SectionHeading>Teaching &amp; Speaking</SectionHeading>

      <motion.div
        variants={stagger(0)}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="space-y-0 divide-y divide-border"
      >
        {teaching.map((item) => (
          <motion.div
            key={item.organization}
            variants={fadeUp}
            className="group py-5 sm:py-6 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6 hover:bg-bg-alt/50 -mx-4 px-4 rounded-md transition-colors duration-300"
          >
            <p className="text-sm font-semibold text-accent uppercase tracking-wide sm:w-52 shrink-0">
              {item.role}
            </p>
            <div>
              <p className="text-base sm:text-lg font-display font-semibold text-text leading-snug group-hover:translate-x-1 transition-transform duration-300">
                {item.organization}
              </p>
              {item.detail && (
                <p className="text-sm text-text-muted mt-0.5">{item.detail}</p>
              )}
              {item.period && (
                <p className="text-xs text-text-muted/60 mt-0.5">{item.period}</p>
              )}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
