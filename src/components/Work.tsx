"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { ventures } from "@/data/ventures";
import { scaleIn, stagger, viewportOnce } from "@/lib/animations";

export function Work() {
  return (
    <section id="work" className="pt-12 sm:pt-16 pb-20 sm:pb-28 section-padding">
      <SectionHeading>What He&rsquo;s Built</SectionHeading>

      <motion.div
        variants={stagger(0)}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="grid sm:grid-cols-2 gap-5 lg:gap-6"
      >
        {ventures.map((venture) => (
          <motion.article
            key={venture.name}
            variants={scaleIn}
            className="group relative border border-border rounded-lg p-6 sm:p-8 bg-surface card-shadow hover:card-shadow-hover hover:-translate-y-1 hover:border-accent/30 transition-all duration-500"
          >
            <div className="flex items-start justify-between gap-3 mb-3">
              <div>
                <h3 className="font-display text-xl font-semibold text-text leading-snug group-hover:text-accent transition-colors duration-300">
                  {venture.name}
                </h3>
                <p className="text-sm text-text-muted mt-1">
                  {venture.role}
                  {venture.current && (
                    <span className="ml-2 inline-block text-[11px] font-semibold uppercase tracking-wider text-accent bg-accent/8 px-2.5 py-0.5 rounded-full">
                      Current
                    </span>
                  )}
                </p>
                {venture.period && (
                  <p className="text-xs text-text-muted/70 mt-0.5">
                    {venture.period}
                  </p>
                )}
              </div>
            </div>

            <p className="text-sm text-text-muted leading-relaxed">
              {venture.description}
            </p>

            {venture.link && (
              <a
                href={venture.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 mt-5 text-sm font-medium text-accent hover:text-accent/80 transition-all group/link"
              >
                Visit
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5">
                  <line x1="7" y1="17" x2="17" y2="7" />
                  <polyline points="7 7 17 7 17 17" />
                </svg>
              </a>
            )}

            <div className="absolute inset-x-0 bottom-0 h-[2px] bg-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left rounded-full" />
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}
