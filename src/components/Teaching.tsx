"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { teaching } from "@/data/teaching";

export function Teaching() {
  return (
    <section id="teaching" className="py-20 sm:py-28 section-padding">
      <SectionHeading>Teaching &amp; Speaking</SectionHeading>

      <div className="space-y-0 divide-y divide-border">
        {teaching.map((item, i) => (
          <motion.div
            key={item.organization}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.35, delay: i * 0.05 }}
            className="py-5 sm:py-6 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6"
          >
            <p className="text-sm font-semibold text-accent uppercase tracking-wide sm:w-48 shrink-0">
              {item.role}
            </p>
            <div>
              <p className="text-base sm:text-lg font-display font-semibold text-text leading-snug">
                {item.organization}
              </p>
              {item.detail && (
                <p className="text-sm text-text-muted mt-0.5">{item.detail}</p>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
