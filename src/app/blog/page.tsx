import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts } from "@/lib/blog";
import { PageTransition } from "@/components/PageTransition";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Reflections on leadership, entrepreneurship, travel, and building civic institutions in Nepal. Santosh Pandey's journal.",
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
            <div className="space-y-0 divide-y divide-border">
              {posts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 sm:gap-6 py-5 sm:py-6 hover:bg-bg-alt/50 -mx-4 px-4 rounded-md transition-all duration-300"
                >
                  <div className="flex-1 min-w-0">
                    <h2 className="text-base sm:text-lg font-display font-semibold text-text group-hover:text-accent transition-colors duration-300 leading-snug">
                      {post.title}
                    </h2>
                    {post.description && (
                      <p className="text-sm text-text-muted mt-1 line-clamp-2">
                        {post.description}
                      </p>
                    )}
                    {post.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {post.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 text-[11px] font-medium text-accent bg-accent/8 rounded-full"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="text-sm text-text-muted">{post.date}</span>
                    <span className="text-xs text-text-muted/60">
                      {post.readTime}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}

          <div className="mt-12 p-5 bg-bg-alt border border-border rounded-md">
            <p className="text-sm font-medium text-text mb-1">
              Adding a new blog post
            </p>
            <p className="text-sm text-text-muted leading-relaxed">
              Create a new <code className="px-1.5 py-0.5 bg-surface border border-border rounded text-xs">.md</code> file
              in the <code className="px-1.5 py-0.5 bg-surface border border-border rounded text-xs">content/blog/</code> directory
              with frontmatter (title, description, date, tags) and your content in Markdown. It will appear here automatically.
            </p>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
