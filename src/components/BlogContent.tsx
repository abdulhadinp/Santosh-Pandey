"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function BlogContent({ content }: { content: string }) {
  return (
    <div className="prose prose-lg max-w-none prose-headings:font-display prose-headings:text-text prose-p:text-text-muted prose-p:leading-[1.8] prose-a:text-accent prose-a:no-underline hover:prose-a:underline prose-strong:text-text prose-li:text-text-muted prose-blockquote:border-accent prose-blockquote:text-text-muted prose-img:rounded-md prose-img:border prose-img:border-border prose-img:shadow-md">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h2: ({ children }) => {
            const text = String(children);
            return <h2 id={slugify(text)}>{children}</h2>;
          },
          h3: ({ children }) => {
            const text = String(children);
            return <h3 id={slugify(text)}>{children}</h3>;
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
