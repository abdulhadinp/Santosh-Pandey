"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { ventures } from "@/data/ventures";

export function Work() {
  return (
    <section id="work" className="py-20 sm:py-28 section-padding">
      <SectionHeading>What He&rsquo;s Built</SectionHeading>

      <div className="grid sm:grid-cols-2 gap-6 lg:gap-8">
        {ventures.map((venture, i) => (
          <motion.article
            key={venture.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            className="group relative border border-border rounded-sm p-6 sm:p-8 bg-surface hover:border-accent/30 transition-colors"
          >
            <div className="flex items-start justify-between gap-3 mb-3">
              <div>
                <h3 className="font-display text-xl font-semibold text-text leading-snug">
                  {venture.name}
                </h3>
                <p className="text-sm text-text-muted mt-0.5">
                  {venture.role}
                  {venture.current && (
                    <span className="ml-2 inline-block text-[11px] font-semibold uppercase tracking-wider text-accent bg-accent/10 px-2 py-0.5 rounded-sm">
                      Current
                    </span>
                  )}
                </p>
              </div>
            </div>

            <p className="text-sm text-text-muted leading-relaxed">
              {venture.description}
            </p>

            {venture.linkPlaceholder && (
              <p className="mt-4 text-xs text-accent/60 font-mono">
                {venture.linkPlaceholder}
              </p>
            )}
          </motion.article>
        ))}
      </div>
    </section>
  );
}
