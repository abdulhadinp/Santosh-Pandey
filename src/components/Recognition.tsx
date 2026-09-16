"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { recognition, pressOutlets } from "@/data/recognition";

export function Recognition() {
  return (
    <section id="recognition" className="py-20 sm:py-28 bg-bg-alt">
      <div className="section-padding">
        <SectionHeading>Recognition</SectionHeading>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          {recognition.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.35, delay: i * 0.06 }}
              className="border-l-[3px] border-accent pl-4 py-2"
            >
              <p className="text-xs font-body uppercase tracking-[0.12em] text-accent font-semibold">
                {item.year}
              </p>
              <h3 className="font-display text-base sm:text-lg font-semibold text-text mt-0.5 leading-snug">
                {item.title}
              </h3>
              {item.detail && (
                <p className="text-sm text-text-muted mt-0.5">{item.detail}</p>
              )}
            </motion.div>
          ))}
        </div>

        {/* Press wordmark strip */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-14 pt-8 border-t border-border"
        >
          <p className="text-xs font-body uppercase tracking-[0.15em] text-text-muted mb-5">
            As seen in
          </p>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
            {pressOutlets.map((outlet) => (
              <span
                key={outlet}
                className="font-display text-lg sm:text-xl font-semibold text-text/40 select-none"
              >
                {outlet}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
