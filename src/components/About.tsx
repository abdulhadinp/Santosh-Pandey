"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";

export function About() {
  return (
    <section id="about" className="py-20 sm:py-28 section-padding">
      <SectionHeading>About Santosh</SectionHeading>

      <div className="grid lg:grid-cols-[1fr_340px] gap-12 lg:gap-20">
        <div className="space-y-5">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="text-base sm:text-lg leading-[1.75] text-text"
          >
            Santosh Pandey is an entrepreneur, political strategist, and educator
            based in Kathmandu. He currently serves as{" "}
            <strong className="font-semibold">
              Country Manager for Yango Ride in Nepal
            </strong>
            , where he leads the local operations of the global mobility platform —
            from partner-driver programs and government relations to brand
            partnerships and community initiatives across the country.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-base sm:text-lg leading-[1.75] text-text"
          >
            His path into business started early: at 16, he co-founded{" "}
            <strong className="font-semibold">Change Bhaktapur</strong>, a youth
            civic-engagement campaign, before going on to work with the{" "}
            <strong className="font-semibold">US Embassy Youth Council Nepal</strong>{" "}
            and <strong className="font-semibold">We Inspire Nepal</strong>. At 20,
            he co-founded{" "}
            <strong className="font-semibold">Offering Happiness</strong>, which grew
            into Nepal&rsquo;s largest experiential-gifting platform, and later
            co-founded <strong className="font-semibold">Oho Cake</strong>, one of
            the country&rsquo;s fastest-growing cake brands. That work earned him a
            spot on the{" "}
            <strong className="font-semibold">Forbes 30 Under 30 Asia</strong> list
            in 2022, and a feature in the National Geographic documentary{" "}
            <em>Own the Room</em>.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base sm:text-lg leading-[1.75] text-text"
          >
            Alongside his business career, Santosh has spent a decade working on
            civic and political capacity-building in Nepal. As{" "}
            <strong className="font-semibold">
              Curator of the Global Shapers Community&rsquo;s Kathmandu Hub
            </strong>{" "}
            (a World Economic Forum initiative), he represented Nepal at{" "}
            <strong className="font-semibold">Summer Davos in 2023</strong>. He now
            leads the{" "}
            <strong className="font-semibold">
              Nepal Center for Political Leadership
            </strong>
            , a platform built to connect aspiring young Nepali leaders with
            experienced political figures — with a goal of helping{" "}
            <strong className="font-semibold">
              1,000 young people run for elected office by 2027
            </strong>
            . He also teaches social media and digital marketing as a{" "}
            <strong className="font-semibold">
              visiting lecturer at Tribhuvan University and Kathmandu University
            </strong>
            .
          </motion.p>
        </div>

        {/* Pull quote + photo placeholder */}
        <div className="space-y-8">
          <motion.blockquote
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="border-l-[3px] border-accent pl-5 py-1"
          >
            <p className="font-display text-xl sm:text-2xl leading-snug text-text font-medium italic">
              &ldquo;Nepal doesn&rsquo;t lack talent. We lack systems that trust
              young people early. That&rsquo;s where the real opportunity
              is.&rdquo;
            </p>
          </motion.blockquote>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="aspect-[4/3] bg-bg-alt border border-border rounded-sm flex items-center justify-center">
              <p className="text-text-muted text-sm text-center px-4 leading-relaxed">
                [Photo — Santosh at WEF / Davos / speaking event]
                <br />
                <span className="text-xs mt-1 block">
                  Supply: candid/event photo, min 640×480px
                </span>
                <br />
                <span className="text-xs block">
                  Path: public/images/about-event.jpg
                </span>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
