"use client";

import { useEffect, useState, useRef, useMemo, useCallback } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

type Item = { title: string; href: string; external?: boolean; keywords: string[] };

const PAGES: Item[] = [
  { title: "Home", href: "/", keywords: ["home", "main", "landing"] },
  { title: "About", href: "/about", keywords: ["about", "bio", "background"] },
  { title: "Journey", href: "/journey", keywords: ["journey", "timeline", "career", "history"] },
  { title: "Work & Ventures", href: "/work", keywords: ["work", "ventures", "yango", "oho", "offering"] },
  { title: "Recognition", href: "/recognition", keywords: ["recognition", "awards", "forbes", "press"] },
  { title: "Teaching & Speaking", href: "/teaching", keywords: ["teaching", "speaking", "lecture", "university"] },
  { title: "Writing", href: "/writing", keywords: ["writing", "blog", "medium", "journal"] },
  { title: "Gallery", href: "/gallery", keywords: ["gallery", "photos", "images"] },
  { title: "Contact", href: "/contact", keywords: ["contact", "email", "reach", "connect"] },
];

const ACTIONS: Item[] = [
  { title: "Open LinkedIn", href: "https://www.linkedin.com/in/santoshpandeynepal/", external: true, keywords: ["linkedin", "social", "connect"] },
  { title: "Read on Medium", href: "https://santoshpandeynepal.medium.com/", external: true, keywords: ["medium", "blog", "articles"] },
  { title: "View on X (Twitter)", href: "https://x.com/santoshpandey__", external: true, keywords: ["twitter", "x", "social"] },
];

function score(query: string, item: Item): number {
  const q = query.toLowerCase().trim();
  if (!q) return 1;
  const t = item.title.toLowerCase();
  if (t === q) return 100;
  if (t.startsWith(q)) return 90;
  if (t.includes(q)) return 80;
  if (item.keywords.some((k) => k.includes(q))) return 60;
  return 0;
}

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);

  const all = useMemo(() => [...PAGES, ...ACTIONS], []);

  const filtered = useMemo(() => {
    return all
      .map((item) => ({ item, score: score(query, item) }))
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score);
  }, [query, all]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen((p) => !p);
      }
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      setQuery("");
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  useEffect(() => setActiveIndex(0), [query]);

  const select = useCallback(
    (item: Item) => {
      setOpen(false);
      if (item.external) {
        window.open(item.href, "_blank", "noopener,noreferrer");
      } else {
        router.push(item.href);
      }
    },
    [router]
  );

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((p) => Math.min(p + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((p) => Math.max(p - 1, 0));
    } else if (e.key === "Enter" && filtered[activeIndex]) {
      select(filtered[activeIndex].item);
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[200]">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto mt-[15vh] w-[92%] max-w-[520px] bg-surface border border-border rounded-xl shadow-2xl overflow-hidden"
          >
            {/* Search */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-border">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-accent shrink-0">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                ref={inputRef}
                type="text"
                placeholder="Search pages, social links..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onKeyDown}
                className="flex-1 bg-transparent text-text placeholder:text-text-muted/50 outline-none text-base"
              />
              <kbd className="hidden sm:inline-flex px-2 py-0.5 text-xs text-text-muted bg-bg-alt border border-border rounded">
                Esc
              </kbd>
            </div>

            {/* Results */}
            <div className="max-h-[320px] overflow-y-auto py-2">
              {filtered.length === 0 ? (
                <p className="px-5 py-8 text-center text-text-muted text-sm">
                  No results for &ldquo;{query}&rdquo;
                </p>
              ) : (
                filtered.map(({ item }, i) => (
                  <button
                    key={item.href}
                    onClick={() => select(item)}
                    onMouseEnter={() => setActiveIndex(i)}
                    className={`w-full flex items-center gap-3 px-5 py-3 text-left transition-colors ${
                      i === activeIndex
                        ? "bg-accent/8 text-accent"
                        : "text-text hover:bg-bg-alt"
                    }`}
                  >
                    <span className="text-sm font-medium flex-1">
                      {item.title}
                    </span>
                    {item.external && (
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-text-muted shrink-0">
                        <line x1="7" y1="17" x2="17" y2="7" />
                        <polyline points="7 7 17 7 17 17" />
                      </svg>
                    )}
                    {i === activeIndex && (
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-accent shrink-0">
                        <line x1="5" y1="12" x2="19" y2="12" />
                        <polyline points="12 5 19 12 12 19" />
                      </svg>
                    )}
                  </button>
                ))
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between px-5 py-2.5 border-t border-border text-xs text-text-muted bg-bg-alt/50">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1">
                  <kbd className="px-1.5 py-0.5 bg-surface border border-border rounded text-[10px]">
                    &uarr;&darr;
                  </kbd>
                  Navigate
                </span>
                <span className="flex items-center gap-1">
                  <kbd className="px-1.5 py-0.5 bg-surface border border-border rounded text-[10px]">
                    &crarr;
                  </kbd>
                  Open
                </span>
              </div>
              <span className="flex items-center gap-1">
                <kbd className="px-1.5 py-0.5 bg-surface border border-border rounded text-[10px]">
                  &8984;
                </kbd>
                K to toggle
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
