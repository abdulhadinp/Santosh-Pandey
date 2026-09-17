"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { fadeUp, viewportOnce } from "@/lib/animations";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSending(true);
    setError("");

    const form = e.currentTarget;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_KEY,
          subject: `New message from ${data.name} — santoshpandey.com.np`,
          from_name: data.name,
          ...data,
        }),
      });

      const result = await res.json();

      if (result.success) {
        setSubmitted(true);
      } else {
        setError("Something went wrong. Please try again.");
      }
    } catch {
      setError("Could not send message. Please try again later.");
    } finally {
      setSending(false);
    }
  }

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
          className="p-6 bg-accent/5 border border-accent/20 rounded-lg card-shadow"
        >
          <p className="text-text font-medium">Thank you for reaching out.</p>
          <p className="text-sm text-text-muted mt-1">
            Your message has been sent. Santosh will get back to you soon.
          </p>
        </motion.div>
      ) : (
        <motion.form
          variants={fadeUp}
          onSubmit={handleSubmit}
          className="space-y-5"
        >
          <input type="hidden" name="botcheck" />
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-text mb-2"
            >
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              className="w-full px-4 py-3 bg-surface border border-border rounded-lg text-sm text-text placeholder:text-text-muted/40 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/10 focus:shadow-[0_0_0_3px_rgba(181,35,29,0.06)] transition-all duration-300"
              placeholder="Your name"
            />
          </div>
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-text mb-2"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              className="w-full px-4 py-3 bg-surface border border-border rounded-lg text-sm text-text placeholder:text-text-muted/40 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/10 focus:shadow-[0_0_0_3px_rgba(181,35,29,0.06)] transition-all duration-300"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label
              htmlFor="message"
              className="block text-sm font-medium text-text mb-2"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              required
              className="w-full px-4 py-3 bg-surface border border-border rounded-lg text-sm text-text placeholder:text-text-muted/40 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/10 focus:shadow-[0_0_0_3px_rgba(181,35,29,0.06)] transition-all duration-300 resize-none"
              placeholder="Partnership, speaking, press inquiry..."
            />
          </div>

          {error && (
            <p className="text-sm text-red-500">{error}</p>
          )}

          <button
            type="submit"
            disabled={sending}
            className="inline-flex items-center gap-2 px-7 py-3 bg-accent text-white text-sm font-medium rounded-lg hover:bg-accent/90 hover:shadow-lg hover:shadow-accent/20 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60 disabled:pointer-events-none transition-all duration-300"
          >
            {sending ? "Sending..." : "Send Message"}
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
        </motion.form>
      )}
    </motion.div>
  );
}
