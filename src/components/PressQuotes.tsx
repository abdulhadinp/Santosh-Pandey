"use client";

import { motion } from "framer-motion";
import { pressQuotes } from "@/data/press-quotes";
import { fadeUp, stagger, viewportOnce } from "@/lib/animations";

export function PressQuotes() {
  return (
    <motion.div
      variants={stagger(0)}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      className="space-y-8"
    >
      <h3 className="font-display text-2xl font-semibold text-text">
        In His Words
      </h3>
      <div className="grid md:grid-cols-2 gap-6">
        {pressQuotes.map((item) => (
          <motion.blockquote
            key={item.date + item.source}
            variants={fadeUp}
            className="group relative bg-surface border border-border/60 hover:border-accent/30 rounded-lg p-5 sm:p-6 card-shadow hover:card-shadow-hover hover:-translate-y-0.5 transition-all duration-500"
          >
            <div className="absolute top-4 left-5 text-accent/15 font-display text-5xl leading-none select-none">
              &ldquo;
            </div>
            <p className="relative text-base leading-relaxed text-text italic pt-4">
              {item.quote}
            </p>
            <footer className="mt-4 pt-3 border-t border-border/40">
              <p className="text-sm font-medium text-text-muted">
                {item.context}
              </p>
              <p className="text-xs text-text-muted/70 mt-0.5">
                {item.source}, {item.date}
              </p>
            </footer>
          </motion.blockquote>
        ))}
      </div>
    </motion.div>
  );
}
