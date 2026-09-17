"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { timeline } from "@/data/timeline";
import { ease, viewportOnce } from "@/lib/animations";

export function Journey() {
  return (
    <section id="journey" className="py-20 sm:py-28 bg-bg-alt">
      <div className="section-padding">
        <SectionHeading>The Journey</SectionHeading>

        <div className="relative">
          {/* Animated timeline spine */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, ease }}
            className="absolute left-[19px] sm:left-1/2 sm:-translate-x-px top-0 bottom-0 w-[2px] bg-gradient-to-b from-accent via-accent/60 to-accent/20 origin-top"
          />

          <div className="space-y-0">
            {timeline.map((entry, i) => {
              const isLeft = i % 2 === 0;
              return (
                <motion.div
                  key={entry.year + entry.title}
                  initial={{ opacity: 0, x: isLeft ? -20 : 20, y: 10 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={viewportOnce}
                  transition={{ duration: 0.5, delay: 0.05, ease }}
                  className={`relative flex items-start gap-4 sm:gap-0 py-6 sm:py-8 ${
                    isLeft ? "sm:flex-row" : "sm:flex-row-reverse"
                  }`}
                >
                  {/* Dot on the spine */}
                  <div className="absolute left-[14px] sm:left-1/2 sm:-translate-x-1/2 top-[30px] sm:top-[38px] z-10">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={viewportOnce}
                      transition={{ duration: 0.3, delay: 0.15, ease }}
                      className="w-[12px] h-[12px] rounded-full bg-accent border-[2px] border-bg-alt shadow-[0_0_0_3px_rgba(181,35,29,0.12)]"
                    />
                  </div>

                  {/* Content card */}
                  <div
                    className={`group ml-10 sm:ml-0 sm:w-[calc(50%-32px)] p-4 rounded-lg hover:bg-surface hover:card-shadow-hover transition-all duration-400 ${
                      isLeft ? "sm:pr-6 sm:text-right" : "sm:pl-6 sm:text-left"
                    }`}
                  >
                    <span className="inline-block text-xs font-body uppercase tracking-[0.14em] text-accent font-semibold mb-1.5">
                      {entry.year}
                    </span>
                    <h3 className="font-display text-lg font-semibold text-text leading-snug">
                      {entry.title}
                    </h3>
                    <p className="text-sm text-text-muted mt-1.5 leading-relaxed">
                      {entry.description}
                    </p>
                  </div>

                  {/* Spacer for the other side */}
                  <div className="hidden sm:block sm:w-[calc(50%-32px)]" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
