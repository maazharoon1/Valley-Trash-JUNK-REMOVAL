"use client";

import { motion } from "framer-motion";
import { Phone, ArrowRight } from "lucide-react";
import { business } from "@/lib/business";

export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-charcoal py-24 sm:py-28">
      <div className="grain-overlay opacity-20" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-1/2 h-[360px] w-[600px] -translate-x-1/2 rounded-full bg-lime/10 blur-3xl"
      />
      <div className="container-px relative mx-auto max-w-4xl text-center">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="text-balance font-display text-3xl font-semibold leading-tight tracking-tightest text-offwhite sm:text-5xl"
        >
          Your clutter isn&rsquo;t going to
          <br className="hidden sm:block" /> remove itself.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mx-auto mt-5 max-w-md text-balance text-steel-light"
        >
          Let&rsquo;s clear it out. Get a free quote or give us a call — we&rsquo;re ready when you are.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.18 }}
          className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row"
        >
          <a
            href="#contact"
            className="group inline-flex items-center justify-center gap-2 rounded-sm bg-lime px-7 py-4 text-[15px] font-bold text-charcoal transition-transform hover:-translate-y-0.5 hover:shadow-lime"
          >
            Get a Free Quote
            <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href={business.phoneHref}
            className="inline-flex items-center justify-center gap-2.5 rounded-sm border border-white/20 px-7 py-4 text-[15px] font-semibold text-offwhite transition-colors hover:border-lime/60 hover:text-lime"
          >
            <Phone size={17} className="text-lime" />
            Call Now
          </a>
        </motion.div>
      </div>
    </section>
  );
}
