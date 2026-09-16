"use client";

import { motion } from "framer-motion";
import { ease, viewportOnce } from "@/lib/animations";

export function SectionHeading({
  children,
  id,
}: {
  children: React.ReactNode;
  id?: string;
}) {
  return (
    <div className="mb-12">
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={viewportOnce}
        transition={{ duration: 0.5, ease }}
        className="w-10 h-[3px] bg-accent mb-4 origin-left"
      />
      <motion.h2
        id={id}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewportOnce}
        transition={{ duration: 0.5, delay: 0.1, ease }}
        className="font-display text-3xl sm:text-4xl font-semibold text-text tracking-[-0.02em]"
      >
        {children}
      </motion.h2>
    </div>
  );
}
