"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { posts, writingIntro } from "@/data/writing";

export function Writing() {
  return (
    <section id="writing" className="py-20 sm:py-28 bg-bg-alt">
      <div className="section-padding">
        <SectionHeading>Writing</SectionHeading>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.4 }}
          className="text-base sm:text-lg text-text-muted leading-relaxed max-w-2xl mb-10"
        >
          {writingIntro}
        </motion.p>

        <div className="space-y-0 divide-y divide-border">
          {posts.map((post, i) => (
            <motion.a
              key={post.title}
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.3, delay: i * 0.04 }}
              className="group flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-6 py-4 sm:py-5 hover:bg-bg/50 -mx-3 px-3 rounded-sm transition-colors"
            >
              <h3 className="text-base font-display font-medium text-text group-hover:text-accent transition-colors leading-snug">
                {post.title}
              </h3>
              <div className="flex items-center gap-3 shrink-0">
                <span className="text-sm text-text-muted">{post.date}</span>
                <span className="text-xs text-accent opacity-0 group-hover:opacity-100 transition-opacity">
                  Read on Medium &rarr;
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
