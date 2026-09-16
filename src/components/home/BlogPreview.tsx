import Link from "next/link";
import { getAllPosts } from "@/lib/blog";
import { SectionHeading } from "../SectionHeading";

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number];

export function BlogPreview() {
  const posts = getAllPosts().slice(0, 4);

  if (posts.length === 0) return null;

  return (
    <section className="py-20 sm:py-28 section-padding">
      <SectionHeading>Blog</SectionHeading>

      <p className="text-base sm:text-lg text-text-muted leading-relaxed max-w-2xl mb-10">
        Reflections on leadership, entrepreneurship, travel, and the work of
        building civic institutions in Nepal.
      </p>

      <div className="space-y-0 divide-y divide-border">
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-6 py-4 sm:py-5 hover:bg-bg-alt/50 -mx-4 px-4 rounded-md transition-all duration-300"
          >
            <h3 className="text-base font-display font-medium text-text group-hover:text-accent transition-colors duration-300 leading-snug">
              {post.title}
            </h3>
            <div className="flex items-center gap-3 shrink-0">
              <span className="text-sm text-text-muted">{post.date}</span>
              <span className="text-xs text-text-muted/60">
                {post.readTime}
              </span>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-8">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-accent/80 transition-colors group"
        >
          View all posts
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-transform duration-300 group-hover:translate-x-1"
          >
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </Link>
      </div>
    </section>
  );
}
