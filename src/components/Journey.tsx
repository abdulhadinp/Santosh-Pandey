"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { timeline } from "@/data/timeline";

export function Journey() {
  return (
    <section id="journey" className="py-20 sm:py-28 bg-bg-alt">
      <div className="section-padding">
        <SectionHeading>The Journey</SectionHeading>

        <div className="relative">
          {/* Timeline spine */}
          <div className="absolute left-[19px] sm:left-1/2 sm:-translate-x-px top-0 bottom-0 w-[2px] bg-accent/20" />

          <div className="space-y-0">
            {timeline.map((entry, i) => {
              const isLeft = i % 2 === 0;
              return (
                <motion.div
                  key={entry.year + entry.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.4, delay: 0.05 }}
                  className={`relative flex items-start gap-4 sm:gap-0 py-6 sm:py-8 ${
                    isLeft
                      ? "sm:flex-row"
                      : "sm:flex-row-reverse"
                  }`}
                >
                  {/* Dot on the spine */}
                  <div className="absolute left-[14px] sm:left-1/2 sm:-translate-x-1/2 top-[30px] sm:top-[38px] z-10">
                    <div className="w-[12px] h-[12px] rounded-full bg-accent border-[2px] border-bg-alt" />
                  </div>

                  {/* Content card */}
                  <div
                    className={`ml-10 sm:ml-0 sm:w-[calc(50%-32px)] ${
                      isLeft ? "sm:pr-4 sm:text-right" : "sm:pl-4 sm:text-left"
                    }`}
                  >
                    <span className="inline-block text-xs font-body uppercase tracking-[0.12em] text-accent font-semibold mb-1">
                      {entry.year}
                    </span>
                    <h3 className="font-display text-lg font-semibold text-text leading-snug">
                      {entry.title}
                    </h3>
                    <p className="text-sm text-text-muted mt-1 leading-relaxed">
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
