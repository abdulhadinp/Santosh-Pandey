"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { fadeUp, slideFromRight, stagger, viewportOnce } from "@/lib/animations";

export function AboutFull() {
  return (
    <section id="about" className="pt-12 sm:pt-16 pb-20 sm:pb-28 section-padding">
      <SectionHeading>About Santosh</SectionHeading>

      {/* Image first */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewportOnce}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
        className="mb-12"
      >
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          <div className="overflow-hidden rounded-lg shadow-xl shadow-black/10 hover:shadow-2xl hover:shadow-black/15 transition-shadow duration-500">
            <div className="aspect-[4/5] sm:aspect-[3/4] overflow-hidden">
              <Image
                src="/images/portrait.webp"
                alt="Santosh Pandey"
                width={800}
                height={1000}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                priority
              />
            </div>
          </div>
          <div className="overflow-hidden rounded-lg shadow-xl shadow-black/10 hover:shadow-2xl hover:shadow-black/15 transition-shadow duration-500">
            <div className="aspect-[4/5] sm:aspect-[3/4] overflow-hidden">
              <Image
                src="/images/about-event.webp"
                alt="Santosh Pandey receiving an award at a JCI event"
                width={800}
                height={1000}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          </div>
        </div>
      </motion.div>

      {/* About text with pull quote */}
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
            <strong className="font-semibold">
              Forbes 30 Under 30 Asia 2022
            </strong>{" "}
            (Retail & eCommerce),{" "}
            <strong className="font-semibold">
              Global Student Entrepreneur Award Nepal 2018
            </strong>
            , and{" "}
            <strong className="font-semibold">
              Best Startup Kathmandu 2019 at Seedstars
            </strong>
            , and is featured in the{" "}
            <em>Own the Room</em> documentary by National Geographic.
          </motion.p>

          <motion.p
            variants={fadeUp}
            className="text-base sm:text-[1.0625rem] leading-[1.8] text-text"
          >
            He is a visiting lecturer at{" "}
            <strong className="font-semibold">
              Tribhuvan University and Kathmandu University
            </strong>
            , an Executive Committee member at the{" "}
            <strong className="font-semibold">
              Nepalese Young Entrepreneurs Forum (NYEF)
            </strong>
            , and a former Curator of the{" "}
            <strong className="font-semibold">
              Global Shapers Community, Kathmandu Hub
            </strong>
            , an initiative of the World Economic Forum. He represented Nepal at{" "}
            <strong className="font-semibold">Summer Davos 2023</strong>.
          </motion.p>

          <motion.p
            variants={fadeUp}
            className="text-base sm:text-[1.0625rem] leading-[1.8] text-text"
          >
            Previously, he co-founded and scaled consumer brands including{" "}
            <strong className="font-semibold">Offering Happiness</strong> and{" "}
            <strong className="font-semibold">Oho Cake</strong>, gaining hands-on
            experience in brand building, marketplace growth, and operations.
          </motion.p>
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
        </motion.div>
      </div>
    </section>
  );
}
