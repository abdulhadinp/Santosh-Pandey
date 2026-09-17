import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllPosts, getPostBySlug } from "@/lib/blog";
import { BlogContent } from "@/components/BlogContent";
import { PageTransition } from "@/components/PageTransition";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Post Not Found" };

  return {
    title: post.title,
    description: post.description,
    keywords: [...post.tags, "Santosh Pandey", "Nepal", "entrepreneurship"],
    alternates: {
      canonical: `/blog/${slug}`,
    },
    openGraph: {
      title: `${post.title} | Santosh Pandey`,
      description: post.description,
      type: "article",
      publishedTime: post.date,
      authors: ["Santosh Pandey"],
      tags: post.tags,
      url: `/blog/${slug}`,
    },
    twitter: {
      card: "summary",
      title: post.title,
      description: post.description,
      creator: "@santoshpandey__",
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) notFound();

  return (
    <PageTransition>
      <div className="pt-16">
        <article className="pt-12 sm:pt-16 pb-20 sm:pb-28 section-padding">
          <div className="max-w-3xl">
            <Link
              href="/blog"
              className="group inline-flex items-center gap-2 text-sm font-medium text-text-muted hover:text-accent transition-all duration-300 mb-10"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="transition-transform duration-300 group-hover:-translate-x-1"
              >
                <line x1="19" y1="12" x2="5" y2="12" />
                <polyline points="12 19 5 12 12 5" />
              </svg>
              Back to Blog
            </Link>

            {post.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mb-5">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 text-xs font-medium text-accent/80 bg-accent/6 rounded-full border border-accent/10"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-text leading-[1.15] tracking-tight mb-5">
              {post.title}
            </h1>

            <div className="flex items-center gap-4 text-sm text-text-muted mb-12 pb-8 border-b border-border/60">
              <span>{post.date}</span>
              <span className="text-xs text-text-muted/50 bg-bg-alt px-2.5 py-0.5 rounded">
                {post.readTime}
              </span>
            </div>

            <BlogContent content={post.content} />
          </div>
        </article>
      </div>
    </PageTransition>
  );
}
