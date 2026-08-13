"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { business } from "@/lib/business";
import { SectionHeading } from "./Services";

const placeholderReviews = [
  {
    quote:
      "Placeholder review copy — swap in a real customer quote once available.",
  },
  {
    quote:
      "Placeholder review copy — swap in a real customer quote once available.",
  },
  {
    quote:
      "Placeholder review copy — swap in a real customer quote once available.",
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="relative overflow-hidden bg-charcoal py-24 sm:py-28">
      <div className="grain-overlay opacity-20" />
      <div className="container-px relative mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Customer Reviews"
          title="Rated by the neighbors we've hauled for"
          dark
        />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="mt-12 flex flex-col items-start gap-6 border border-white/10 bg-charcoal-light p-8 sm:flex-row sm:items-center sm:gap-10"
        >
          <div className="text-center sm:text-left">
            <p className="font-display text-6xl font-bold leading-none text-lime">
              {business.rating}
            </p>
            <div className="mt-3 flex items-center justify-center gap-1 sm:justify-start" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={16}
                  className="fill-lime text-lime"
                  style={i === 4 ? { clipPath: "inset(0 30% 0 0)" } : undefined}
                />
              ))}
            </div>
            <p className="mt-2 font-mono text-xs uppercase tracking-wide text-steel-light">
              {business.reviewCount} verified reviews
            </p>
          </div>
          <div className="h-px w-full bg-white/10 sm:h-16 sm:w-px" />
          <p className="max-w-md text-sm leading-relaxed text-steel-light">
            Our rating reflects real jobs completed for homes and properties around Big Lake. We keep it that way one haul at a time.
          </p>
        </motion.div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {placeholderReviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="ticket-stub-dark rounded-sm p-6"
            >
              <div className="flex items-center gap-1" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} size={13} className="fill-lime text-lime" />
                ))}
              </div>
              <p className="mt-4 text-sm italic leading-relaxed text-steel-light/80">
                &ldquo;{review.quote}&rdquo;
              </p>
              <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-steel">
                Placeholder — pending real review
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
