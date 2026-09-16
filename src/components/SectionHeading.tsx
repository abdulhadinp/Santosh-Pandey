"use client";

import { motion } from "framer-motion";

export function SectionHeading({
  children,
  id,
}: {
  children: React.ReactNode;
  id?: string;
}) {
  return (
    <motion.h2
      id={id}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
      className="font-display text-3xl sm:text-4xl font-semibold text-text tracking-tight mb-10"
    >
      {children}
    </motion.h2>
  );
}
