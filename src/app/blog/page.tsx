import type { Metadata } from "next";
import { getAllPosts, getAllTags } from "@/lib/blog";
import { PageTransition } from "@/components/PageTransition";
import { SectionHeading } from "@/components/SectionHeading";
import { BlogFilter } from "@/components/BlogFilter";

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
  const allTags = getAllTags();

  return (
    <PageTransition>
      <div className="pt-16">
        <section className="pt-12 sm:pt-16 pb-20 sm:pb-28 section-padding">
          <SectionHeading>Blog</SectionHeading>
          <p className="text-base sm:text-lg text-text-muted leading-relaxed max-w-2xl mb-10">
            Reflections on leadership, entrepreneurship, travel, and the work of
            building civic institutions in Nepal.
          </p>

          <BlogFilter posts={posts} allTags={allTags} />
        </section>
      </div>
    </PageTransition>
  );
}
