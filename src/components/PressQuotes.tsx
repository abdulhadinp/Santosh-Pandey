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
            className="border-l-[3px] border-accent/30 hover:border-accent pl-5 py-3 transition-colors duration-300"
          >
            <p className="text-base leading-relaxed text-text italic">
              &ldquo;{item.quote}&rdquo;
            </p>
            <footer className="mt-3">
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
