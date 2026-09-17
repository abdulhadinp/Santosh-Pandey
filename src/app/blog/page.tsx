import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts } from "@/lib/blog";
import { PageTransition } from "@/components/PageTransition";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Blog | Insights on Leadership, Entrepreneurship & Nepal",
  description:
    "Articles and reflections by Santosh Pandey on leadership, entrepreneurship, mobility, civic engagement, and building institutions in Nepal. Insights from a Forbes 30 Under 30 entrepreneur and Yango Nepal Country Manager.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "Santosh Pandey's Blog | Leadership & Entrepreneurship in Nepal",
    description:
      "Reflections on leading Yango Nepal, building ventures, civic leadership, and the work of empowering Nepal's next generation.",
    url: "/blog",
  },
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <PageTransition>
      <div className="pt-20">
        <section className="py-20 sm:py-28 section-padding">
          <SectionHeading>Blog</SectionHeading>
          <p className="text-base sm:text-lg text-text-muted leading-relaxed max-w-2xl mb-12">
            Reflections on leadership, entrepreneurship, travel, and the work of
            building civic institutions in Nepal.
          </p>

          {posts.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-text-muted">No posts yet. Check back soon.</p>
            </div>
          ) : (
            <div className="space-y-0">
              {posts.map((post) => (
                <Link
                  key={post.slug}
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
                            className="px-2.5 py-0.5 text-[11px] font-medium text-accent/80 bg-accent/6 rounded-full border border-accent/10"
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
              ))}
            </div>
          )}
        </section>
      </div>
    </PageTransition>
  );
}
