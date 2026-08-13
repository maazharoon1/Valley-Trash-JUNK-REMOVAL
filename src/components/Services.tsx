"use client";

import { motion } from "framer-motion";
import {
  Sofa,
  Refrigerator,
  Home,
  Trees,
  HardHat,
  Building2,
  Truck,
  Boxes,
  ArrowUpRight,
} from "lucide-react";
import { services } from "@/lib/business";

const icons = [Boxes, Sofa, Refrigerator, Home, Trees, HardHat, Building2, Truck];

export default function Services() {
  return (
    <section id="services" className="bg-offwhite py-24 sm:py-28">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="What We Haul"
          title="Junk removal services for every corner of the property"
          description="From a single couch to a full property cleanout, our crew is equipped to handle it."
        />

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => {
            const Icon = icons[i % icons.length];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
                className="group relative flex flex-col justify-between overflow-hidden border border-charcoal/10 bg-white p-6 transition-colors hover:border-charcoal/25"
              >
                <span className="ticket-stub absolute right-4 top-4 rounded-sm bg-offwhite px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wide text-steel">
                  {service.ticket}
                </span>

                <div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-sm bg-charcoal text-lime transition-colors group-hover:bg-lime group-hover:text-charcoal">
                    <Icon size={20} strokeWidth={2} />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold leading-snug text-charcoal">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-steel">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-1 text-xs font-bold uppercase tracking-wide text-charcoal/40 transition-colors group-hover:text-lime-dim">
                  Get a quote
                  <ArrowUpRight
                    size={14}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </div>

                <a href="#contact" className="absolute inset-0" aria-label={`Get a quote for ${service.title}`} />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  dark = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55 }}
      className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}
    >
      <span
        className={`font-mono text-xs font-bold uppercase tracking-[0.18em] ${
          dark ? "text-lime" : "text-lime-dim"
        }`}
      >
        {eyebrow}
      </span>
      <h2
        className={`mt-3 text-balance font-display text-3xl font-semibold leading-tight tracking-tightest sm:text-4xl ${
          dark ? "text-offwhite" : "text-charcoal"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-4 text-balance text-base leading-relaxed ${dark ? "text-steel-light" : "text-steel"}`}>
          {description}
        </p>
      )}
    </motion.div>
  );
}
