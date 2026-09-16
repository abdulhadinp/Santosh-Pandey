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
      className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4"
    >
      {galleryImages.map((img, i) => (
        <motion.figure
          key={img.caption}
          variants={scaleIn}
          className="group relative overflow-hidden rounded-md aspect-square"
        >
          {img.placeholder || !img.src ? (
            <div className="w-full h-full bg-bg-alt border border-border flex items-center justify-center p-3">
              <p className="text-xs text-text-muted text-center leading-relaxed">
                [Photo Needed]
                <br />
                <span className="text-[10px] text-text-muted/60 mt-1 block">
                  {img.caption}
                </span>
              </p>
            </div>
          ) : (
            <>
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <figcaption className="absolute bottom-0 left-0 right-0 p-3 text-xs text-white opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                {img.caption}
              </figcaption>
            </>
          )}
        </motion.figure>
      ))}
    </motion.div>
  );
}
