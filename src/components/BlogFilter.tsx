"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

interface Post {
  slug: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  readTime: string;
}

export function BlogFilter({
  posts,
  allTags,
}: {
  posts: Post[];
  allTags: string[];
}) {
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const filtered = activeTag
    ? posts.filter((post) => post.tags.includes(activeTag))
    : posts;

  return (
    <>
      <div className="flex flex-wrap items-center gap-2 mb-10">
        <button
          onClick={() => setActiveTag(null)}
          className={`px-3.5 py-1.5 text-sm rounded-lg border transition-all duration-300 ${
            activeTag === null
              ? "bg-accent text-white border-accent shadow-sm shadow-accent/20"
              : "bg-surface text-text-muted border-border hover:border-accent/40 hover:text-accent"
          }`}
        >
          All
        </button>
        {allTags.map((tag) => (
          <button
            key={tag}
            onClick={() => setActiveTag(activeTag === tag ? null : tag)}
            className={`px-3.5 py-1.5 text-sm rounded-lg border transition-all duration-300 ${
              activeTag === tag
                ? "bg-accent text-white border-accent shadow-sm shadow-accent/20"
                : "bg-surface text-text-muted border-border hover:border-accent/40 hover:text-accent"
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="py-16 text-center">
          <p className="text-text-muted">No posts match this filter.</p>
          <button
            onClick={() => setActiveTag(null)}
            className="mt-3 text-sm text-accent hover:text-accent/80 transition-colors"
          >
            Clear filter
          </button>
        </div>
      ) : (
        <div className="space-y-0">
          <AnimatePresence mode="popLayout">
            {filtered.map((post) => (
              <motion.div
                key={post.slug}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                <Link
                  href={`/blog/${post.slug}`}
                  className="group flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 sm:gap-6 py-5 sm:py-6 -mx-4 px-4 border-b border-border/50 first:border-t hover:bg-surface hover:border-border rounded-lg hover:card-shadow-hover hover:-translate-y-0.5 transition-all duration-400"
                >
                  <div className="flex-1 min-w-0">
                    <h2 className="text-base sm:text-lg font-display font-semibold text-text group-hover:text-accent transition-colors duration-300 leading-snug">
                      {post.title}
                    </h2>
                    {post.description && (
                      <p className="text-sm text-text-muted mt-1.5 line-clamp-2">
                        {post.description}
                      </p>
                    )}
                    {post.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-2.5">
                        {post.tags.map((tag) => (
                          <span
                            key={tag}
                            className={`px-2.5 py-0.5 text-[11px] font-medium rounded-full border transition-colors duration-200 ${
                              activeTag === tag
                                ? "text-accent bg-accent/10 border-accent/30"
                                : "text-accent/80 bg-accent/6 border-accent/10"
                            }`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="text-sm text-text-muted">{post.date}</span>
                    <span className="text-xs text-text-muted/50 bg-bg-alt px-2 py-0.5 rounded">
                      {post.readTime}
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      <p className="mt-6 text-xs text-text-muted/50">
        {filtered.length} {filtered.length === 1 ? "post" : "posts"}
        {activeTag ? ` tagged "${activeTag}"` : " total"}
      </p>
    </>
  );
}
