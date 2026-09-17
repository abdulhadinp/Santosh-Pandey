"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { SectionHeading } from "../SectionHeading";
import { fadeUp, slideFromRight, stagger, viewportOnce } from "@/lib/animations";

export function AboutPreview() {
  return (
    <section className="py-20 sm:py-28 section-padding">
      <SectionHeading>About Santosh</SectionHeading>

      <div className="grid lg:grid-cols-[1fr_380px] gap-12 lg:gap-16">
        <motion.div
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="space-y-6"
        >
          <motion.p
            variants={fadeUp}
            className="text-base sm:text-[1.0625rem] leading-[1.8] text-text"
          >
            Santosh Pandey is an award-winning entrepreneur and business leader
            with deep experience in e-commerce, retail, and technology-driven
            platforms in Nepal. He currently serves as the{" "}
            <strong className="font-semibold">
              Country Manager of Yango Nepal
            </strong>
            , leading operations, market expansion, and growth strategy, with a
            focus on building a scalable and sustainable mobility ecosystem.
          </motion.p>

          <motion.p
            variants={fadeUp}
            className="text-base sm:text-[1.0625rem] leading-[1.8] text-text"
          >
            A serial entrepreneur, Santosh has co-founded multiple consumer and
            digital ventures. His work has been recognized with honors including{" "}
            <strong className="font-semibold">Forbes 30 Under 30 Asia 2022</strong>,{" "}
            <strong className="font-semibold">GSEA Nepal 2018</strong>, and{" "}
            <strong className="font-semibold">Seedstars Best Startup 2019</strong>,
            and is featured in the <em>Own the Room</em> documentary by National
            Geographic.
          </motion.p>

          <motion.div variants={fadeUp}>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-accent/80 transition-colors group"
            >
              Read full bio
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-300 group-hover:translate-x-1">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          variants={stagger(0.2)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="space-y-8"
        >
          <motion.blockquote
            variants={slideFromRight}
            className="relative border-l-[3px] border-accent pl-6 py-2"
          >
            <p className="font-display text-xl sm:text-[1.375rem] leading-[1.4] text-text font-medium italic">
              &ldquo;Nepal doesn&rsquo;t lack talent. We lack systems that trust
              young people early. That&rsquo;s where the real opportunity
              is.&rdquo;
            </p>
          </motion.blockquote>

          <motion.div
            variants={slideFromRight}
            className="overflow-hidden rounded-lg shadow-xl shadow-black/10 hover:shadow-2xl hover:shadow-black/15 transition-shadow duration-500"
          >
            <div className="aspect-[4/3] overflow-hidden">
              <Image
                src="/images/about-event.webp"
                alt="Santosh Pandey receiving an award at a JCI event"
                width={1024}
                height={683}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
