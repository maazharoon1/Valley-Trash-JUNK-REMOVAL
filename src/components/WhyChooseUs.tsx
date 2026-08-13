"use client";

import { motion } from "framer-motion";
import { MapPin, Clock, Users, HandMetal, ClipboardCheck, Recycle } from "lucide-react";
import { whyChooseUs } from "@/lib/business";
import { SectionHeading } from "./Services";

const icons = [MapPin, Clock, Users, HandMetal, ClipboardCheck, Recycle];

export default function WhyChooseUs() {
  return (
    <section className="bg-offwhite py-24 sm:py-28">
      <div className="container-px mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[0.75fr_1.25fr] lg:gap-10">
          <div>
            <SectionHeading
              eyebrow="Why Valley Trash"
              title="Junk removal that respects your time and your property"
            />
            <a
              href="#contact"
              className="mt-8 inline-flex items-center justify-center rounded-sm bg-charcoal px-6 py-3.5 text-sm font-bold text-offwhite transition-colors hover:bg-charcoal-light"
            >
              Get Your Free Quote
            </a>
          </div>

          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-charcoal/10 bg-charcoal/10 sm:grid-cols-2">
            {whyChooseUs.map((item, i) => {
              const Icon = icons[i];
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.45, delay: (i % 4) * 0.06 }}
                  className="bg-offwhite p-6"
                >
                  <Icon size={19} className="text-lime-dim" strokeWidth={2.1} />
                  <h3 className="mt-3.5 font-display text-base font-semibold text-charcoal">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-steel">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
