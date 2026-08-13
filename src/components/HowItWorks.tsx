"use client";

import { motion } from "framer-motion";
import { PhoneCall, Truck, Sparkles } from "lucide-react";
import { processSteps } from "@/lib/business";
import { SectionHeading } from "./Services";

const icons = [PhoneCall, Truck, Sparkles];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative overflow-hidden bg-charcoal py-24 sm:py-28">
      <div className="grain-overlay opacity-20" />
      <div className="container-px relative mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="The Process"
          title="Three steps from cluttered to clear"
          description="No walkthroughs, no waiting around — here's exactly how a job with us goes."
          dark
        />

        <div className="relative mt-16 grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-6">
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-[26px] hidden h-px bg-white/10 sm:block"
          />
          {processSteps.map((item, i) => {
            const Icon = icons[i];
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="relative"
              >
                <div className="relative z-10 flex items-center gap-3">
                  <span className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-sm border border-lime/40 bg-charcoal font-mono text-sm font-bold text-lime">
                    {item.step}
                  </span>
                  <span className="hidden h-px flex-1 bg-white/10 sm:block" />
                </div>

                <div className="ticket-stub-dark mt-5 rounded-sm p-5">
                  <Icon size={20} className="text-lime" strokeWidth={2} />
                  <h3 className="mt-4 font-display text-xl font-semibold text-offwhite">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-steel-light">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
