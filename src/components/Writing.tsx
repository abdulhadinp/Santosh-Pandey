"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { posts, writingIntro } from "@/data/writing";
import { fadeUp, stagger, viewportOnce } from "@/lib/animations";

export function Writing() {
  return (
    <section id="writing" className="py-20 sm:py-28 bg-bg-alt">
      <div className="section-padding">
        <SectionHeading>Writing</SectionHeading>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
          className="text-base sm:text-lg text-text-muted leading-relaxed max-w-2xl mb-10"
        >
          {writingIntro}
        </motion.p>

        <motion.div
          variants={stagger(0.05)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="space-y-0 divide-y divide-border"
        >
          {posts.map((post) => (
            <motion.a
              key={post.title}
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              variants={fadeUp}
              className="group flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-6 py-4 sm:py-5 hover:bg-bg/50 -mx-4 px-4 rounded-md transition-all duration-300"
            >
              <h3 className="text-base font-display font-medium text-text group-hover:text-accent transition-colors duration-300 leading-snug">
                {post.title}
              </h3>
              <div className="flex items-center gap-3 shrink-0">
                <span className="text-sm text-text-muted">{post.date}</span>
                <span className="text-xs text-accent opacity-0 group-hover:opacity-100 translate-x-[-4px] group-hover:translate-x-0 transition-all duration-300">
                  Read on Medium &rarr;
                </span>
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
