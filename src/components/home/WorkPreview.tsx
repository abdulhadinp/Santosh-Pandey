"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { SectionHeading } from "../SectionHeading";
import { ventures } from "@/data/ventures";
import { scaleIn, stagger, viewportOnce } from "@/lib/animations";

export function WorkPreview() {
  return (
    <section className="py-20 sm:py-28 section-padding">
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
            <div className="mb-3">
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
            <p className="text-sm text-text-muted leading-relaxed line-clamp-3">
              {venture.description}
            </p>
            <div className="absolute inset-x-0 bottom-0 h-[2px] bg-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left rounded-full" />
          </motion.article>
        ))}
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
          View all ventures
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-300 group-hover:translate-x-1">
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </Link>
      </motion.div>
    </section>
  );
}
