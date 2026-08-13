"use client";

import { motion } from "framer-motion";
import { Star, MapPin, Zap, ShieldCheck } from "lucide-react";
import { business } from "@/lib/business";

const items = [
  {
    icon: Star,
    label: `${business.rating}/5 Rating`,
    sub: `${business.reviewCount} reviews`,
  },
  {
    icon: MapPin,
    label: "Local Big Lake Service",
    sub: "Mat-Su Valley area",
  },
  {
    icon: Zap,
    label: "Fast & Hassle-Free",
    sub: "Simple quote process",
  },
  {
    icon: ShieldCheck,
    label: "Professional Crew",
    sub: "Careful, courteous hauling",
  },
];

export default function TrustBar() {
  return (
    <section className="relative border-b border-charcoal/10 bg-offwhite">
      <div className="container-px mx-auto grid max-w-7xl grid-cols-2 gap-px overflow-hidden border-x border-charcoal/10 bg-charcoal/10 sm:grid-cols-4">
        {items.map((item, i) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="flex flex-col items-start gap-2.5 bg-offwhite px-5 py-7 sm:px-7"
          >
            <item.icon size={20} className="text-lime-dim" strokeWidth={2.2} />
            <div>
              <p className="font-display text-[15px] font-semibold leading-tight text-charcoal">
                {item.label}
              </p>
              <p className="mt-0.5 font-mono text-[11px] uppercase tracking-wide text-steel">
                {item.sub}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
