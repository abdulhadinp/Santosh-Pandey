"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { fadeUp, stagger, viewportOnce } from "@/lib/animations";

const MEDIA_ITEMS = [
  {
    type: "youtube" as const,
    title: "TEDx Talk: Stepping Out of Your Comfort Zone",
    event: "TEDxBhaktapur",
    description:
      "Santosh shares his journey from introversion to entrepreneurship, arguing that growth only happens when you embrace the limited opportunities life presents.",
    videoId: "10Zs5TtCVCg",
    url: "https://youtu.be/10Zs5TtCVCg",
  },
  {
    type: "documentary" as const,
    title: "Own the Room",
    event: "National Geographic / Disney+",
    description:
      "A National Geographic documentary following young entrepreneurs competing at the Global Student Entrepreneur Awards, featuring Santosh and Offering Happiness's story.",
    url: "https://www.disneyplus.com/movies/own-the-room/3BGKkSqs0pRz",
    year: "2021",
  },
];

function YouTubeEmbed({ videoId, title }: { videoId: string; title: string }) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="absolute inset-0 w-full h-full"
      />
    );
  }

  return (
    <button
      onClick={() => setPlaying(true)}
      className="absolute inset-0 w-full h-full group/play cursor-pointer"
      aria-label={`Play ${title}`}
    >
      <Image
        src={`https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`}
        alt={title}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/30 group-hover/play:bg-black/40 transition-colors duration-300" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-accent/90 group-hover/play:bg-accent group-hover/play:scale-110 flex items-center justify-center shadow-xl shadow-black/20 transition-all duration-300">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="white"
            className="ml-1"
          >
            <polygon points="5 3 19 12 5 21 5 3" />
          </svg>
        </div>
      </div>
    </button>
  );
}

export function Media() {
  return (
    <section className="py-20 sm:py-28 bg-bg-alt">
      <div className="section-padding">
        <SectionHeading>Media</SectionHeading>

        <motion.div
          variants={stagger(0)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="grid md:grid-cols-2 gap-6"
        >
          {MEDIA_ITEMS.map((item) => (
            <motion.div
              key={item.title}
              variants={fadeUp}
              className="group rounded-lg overflow-hidden border border-border bg-surface card-shadow hover:card-shadow-hover transition-all duration-500"
            >
              <div className="relative aspect-video overflow-hidden bg-black">
                {item.type === "youtube" && item.videoId ? (
                  <YouTubeEmbed videoId={item.videoId} title={item.title} />
                ) : (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800 group/doc"
                  >
                    <div className="text-center px-6">
                      <div className="w-14 h-14 mx-auto mb-3 rounded-full bg-white/10 flex items-center justify-center">
                        <svg
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="white"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18" />
                          <line x1="7" y1="2" x2="7" y2="22" />
                          <line x1="17" y1="2" x2="17" y2="22" />
                          <line x1="2" y1="12" x2="22" y2="12" />
                          <line x1="2" y1="7" x2="7" y2="7" />
                          <line x1="2" y1="17" x2="7" y2="17" />
                          <line x1="17" y1="7" x2="22" y2="7" />
                          <line x1="17" y1="17" x2="22" y2="17" />
                        </svg>
                      </div>
                      <p className="text-white/90 font-display text-lg font-semibold">
                        {item.title}
                      </p>
                      <p className="text-white/50 text-sm mt-1">
                        Watch on Disney+
                      </p>
                    </div>
                  </a>
                )}
              </div>

              <div className="p-5 sm:p-6">
                <p className="text-xs font-body uppercase tracking-[0.14em] text-accent font-semibold mb-1.5">
                  {item.event}
                  {item.type === "documentary" && item.year && (
                    <span className="text-text-muted/60"> &middot; {item.year}</span>
                  )}
                </p>
                <h3 className="font-display text-lg font-semibold text-text leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm text-text-muted mt-2 leading-relaxed">
                  {item.description}
                </p>

                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 mt-4 text-sm font-medium text-accent hover:text-accent/80 transition-all group/link"
                >
                  {item.type === "youtube" ? "Watch on YouTube" : "Watch on Disney+"}
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                  >
                    <line x1="7" y1="17" x2="17" y2="7" />
                    <polyline points="7 7 17 7 17 17" />
                  </svg>
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
