"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { fadeUp, viewportOnce } from "@/lib/animations";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      className="mt-10 max-w-lg"
    >
      <motion.h3
        variants={fadeUp}
        className="font-display text-xl font-semibold text-text mb-4"
      >
        Send a Message
      </motion.h3>

      {submitted ? (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-6 bg-accent/5 border border-accent/20 rounded-md"
        >
          <p className="text-text font-medium">Thank you for reaching out.</p>
          <p className="text-sm text-text-muted mt-1">
            Your message has been sent. Santosh will get back to you soon.
          </p>
        </motion.div>
      ) : (
        <motion.form
          variants={fadeUp}
          onSubmit={(e) => {
            e.preventDefault();
            // [TODO: Connect to Formspree, Resend, or email service]
            // For now, just show the success state
            setSubmitted(true);
          }}
          className="space-y-4"
        >
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-text mb-1.5"
            >
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              className="w-full px-4 py-2.5 bg-surface border border-border rounded-md text-sm text-text placeholder:text-text-muted/50 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/20 transition-colors"
              placeholder="Your name"
            />
          </div>
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-text mb-1.5"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              className="w-full px-4 py-2.5 bg-surface border border-border rounded-md text-sm text-text placeholder:text-text-muted/50 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/20 transition-colors"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label
              htmlFor="message"
              className="block text-sm font-medium text-text mb-1.5"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              required
              className="w-full px-4 py-2.5 bg-surface border border-border rounded-md text-sm text-text placeholder:text-text-muted/50 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/20 transition-colors resize-none"
              placeholder="Partnership, speaking, press inquiry..."
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-white text-sm font-medium rounded-sm hover:bg-accent/90 transition-colors"
          >
            Send Message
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
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          </button>
          <p className="text-xs text-text-muted/60">
            [TODO: Connect to email service (Formspree/Resend) for actual delivery]
          </p>
        </motion.form>
      )}
    </motion.div>
  );
}
