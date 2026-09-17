"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { galleryImages } from "@/data/gallery";
import { scaleIn, stagger, viewportOnce } from "@/lib/animations";

export function Gallery() {
  return (
    <motion.div
      variants={stagger(0)}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
    >
      {galleryImages.map((img) => (
        <motion.figure
          key={img.caption}
          variants={scaleIn}
          className="group relative overflow-hidden rounded-lg card-shadow hover:card-shadow-hover hover:-translate-y-1 transition-all duration-500"
        >
          {img.placeholder || !img.src ? (
            <div className="aspect-[4/3] bg-bg-alt border border-border flex items-center justify-center p-4">
              <div className="text-center">
                <p className="text-xs text-text-muted font-medium">
                  [Photo Needed]
                </p>
                <p className="text-[11px] text-text-muted/60 mt-1">
                  {img.caption}
                </p>
              </div>
            </div>
          ) : (
            <div className="aspect-[4/3] overflow-hidden">
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          )}
          <figcaption className="p-3.5 sm:p-4 bg-surface border border-t-0 border-border/60 rounded-b-lg">
            <p className="text-sm font-semibold text-text leading-snug">
              {img.caption}
            </p>
            {img.description && (
              <p className="text-xs text-text-muted mt-1.5 leading-relaxed">
                {img.description}
              </p>
            )}
          </figcaption>
        </motion.figure>
      ))}
    </motion.div>
  );
}
