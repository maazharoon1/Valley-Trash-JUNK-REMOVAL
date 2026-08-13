"use client";

import { motion } from "framer-motion";
import { MapPin, Clock, ArrowRight } from "lucide-react";
import { business } from "@/lib/business";
import { SectionHeading } from "./Services";

export default function ServiceArea() {
  const mapQuery = encodeURIComponent(business.address.full);

  return (
    <section id="service-area" className="bg-offwhite py-24 sm:py-28">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Where We Work"
          title="Serving Big Lake, Alaska"
          description="Based right in the community, and ready to haul for homes and properties across the Mat-Su Valley."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="flex flex-col justify-between border border-charcoal/10 bg-white p-7 sm:p-8"
          >
            <div>
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-charcoal text-lime">
                  <MapPin size={18} />
                </span>
                <div>
                  <p className="font-display text-base font-semibold text-charcoal">
                    {business.address.line1}
                  </p>
                  <p className="text-sm text-steel">{business.address.line2}</p>
                </div>
              </div>

              <div className="mt-6 flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-charcoal text-lime">
                  <Clock size={18} />
                </span>
                <div>
                  <p className="font-display text-base font-semibold text-charcoal">Hours</p>
                  <p className="text-sm text-steel">{business.hours}</p>
                </div>
              </div>
            </div>

            <a
              href="#contact"
              className="group mt-8 inline-flex items-center justify-center gap-2 rounded-sm bg-lime px-6 py-3.5 text-sm font-bold text-charcoal transition-transform hover:-translate-y-0.5"
            >
              Get Junk Removed
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative min-h-[280px] overflow-hidden border border-charcoal/10 lg:min-h-0"
          >
            <iframe
              title={`Map showing ${business.name} location in Big Lake, AK`}
              src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
              className="h-full w-full grayscale-[35%]"
              style={{ minHeight: 280, border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
