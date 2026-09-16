import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center section-padding">
      <div className="text-center">
        <p className="text-6xl sm:text-8xl font-display font-bold text-accent/20">
          404
        </p>
        <h1 className="mt-4 font-display text-2xl sm:text-3xl font-semibold text-text">
          Page not found
        </h1>
        <p className="mt-2 text-text-muted max-w-md mx-auto">
          The page you&rsquo;re looking for doesn&rsquo;t exist or has been
          moved.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 mt-6 px-6 py-3 bg-accent text-white text-sm font-medium rounded-sm hover:bg-accent/90 transition-colors"
        >
          Back to home
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
        </Link>
      </div>
    </div>
  );
}
