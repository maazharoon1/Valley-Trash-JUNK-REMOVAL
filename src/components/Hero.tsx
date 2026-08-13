"use client";

import { motion } from "framer-motion";
import { Phone, ArrowRight, Star } from "lucide-react";
import { business } from "@/lib/business";

const easeOut = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-charcoal pb-20 pt-32 sm:pb-24 sm:pt-40">
      <div className="grain-overlay" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full bg-lime/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-1/2 h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent"
      />

      <div className="container-px relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        {/* Copy column */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: easeOut }}
            className="ticket-stub-dark inline-flex items-center gap-2 rounded-sm px-3.5 py-1.5"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-lime" />
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-offwhite/80">
              Big Lake&rsquo;s Local Junk Removal Team
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: easeOut }}
            className="mt-6 text-balance font-display text-[2.6rem] font-semibold leading-[1.04] tracking-tightest text-offwhite sm:text-6xl lg:text-[4.2rem]"
          >
            Clear the clutter.
            <br />
            <span className="text-lime">Reclaim your space.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease: easeOut }}
            className="mt-6 max-w-md text-balance font-body text-lg leading-relaxed text-steel-light"
          >
            Professional junk removal and hauling for Big Lake homes and properties. Tell us what needs to go — we handle the lifting, loading, and hauling.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24, ease: easeOut }}
            className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center"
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
              Call {business.phone}
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-10 flex items-center gap-4 border-t border-white/10 pt-6"
          >
            <div className="flex items-center gap-1" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={15}
                  className={i < 5 ? "fill-lime text-lime" : "fill-steel text-steel"}
                  style={i === 4 ? { clipPath: "inset(0 30% 0 0)" } : undefined}
                />
              ))}
            </div>
            <p className="font-mono text-xs text-steel-light">
              <span className="font-bold text-offwhite">{business.rating}/5</span> from {business.reviewCount} local reviews
            </p>
          </motion.div>
        </div>

        {/* Visual column */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: easeOut }}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <div className="relative rounded-sm border border-white/10 bg-charcoal-light p-6 sm:p-8">
            <div className="mb-6 flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-steel-light">
                Dispatch Ticket
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-lime">
                #VT-0142
              </span>
            </div>

            <TruckGraphic />

            <div className="mt-6 grid grid-cols-3 gap-3 border-t border-white/10 pt-5">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-steel-light">Status</p>
                <p className="mt-1 font-display text-sm font-semibold text-lime">Loaded</p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-steel-light">Service Area</p>
                <p className="mt-1 font-display text-sm font-semibold text-offwhite">Big Lake, AK</p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-steel-light">Crew</p>
                <p className="mt-1 font-display text-sm font-semibold text-offwhite">On Site</p>
              </div>
            </div>
          </div>

          {/* Floating rating badge */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: [0, -8, 0] }}
            transition={{
              opacity: { duration: 0.6, delay: 0.7 },
              y: { duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.9 },
            }}
            className="absolute -bottom-6 -left-5 flex items-center gap-3 rounded-sm border border-white/10 bg-charcoal px-4 py-3 shadow-xl sm:-left-8"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-lime/15">
              <Star size={18} className="fill-lime text-lime" />
            </div>
            <div>
              <p className="font-display text-base font-bold leading-none text-offwhite">{business.rating} / 5</p>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-wide text-steel-light">
                {business.reviewCount} reviews
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function TruckGraphic() {
  return (
    <div className="relative aspect-[4/3] w-full">
      <svg
        viewBox="0 0 400 300"
        className="h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Illustration of a junk removal truck with its bed loaded"
      >
        <line x1="10" y1="240" x2="390" y2="240" stroke="#2A2F35" strokeWidth="1.5" />

        {/* Truck cab */}
        <path
          d="M40 240V190C40 184 44 180 50 180H95L120 150H150V240"
          stroke="#F5F3EC"
          strokeOpacity="0.85"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <rect x="60" y="188" width="26" height="24" rx="2" stroke="#C6F135" strokeWidth="2" />

        {/* Truck bed frame */}
        <path
          d="M150 240V160H340C346 160 350 164 350 170V240"
          stroke="#F5F3EC"
          strokeOpacity="0.85"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />

        {/* Load bars filling the bed — signature "load gauge" motif */}
        <motion.g
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.4 }}
        >
          {[
            { x: 162, w: 34, h: 60 },
            { x: 200, w: 30, h: 78 },
            { x: 234, w: 40, h: 48 },
            { x: 278, w: 28, h: 66 },
            { x: 310, w: 26, h: 40 },
          ].map((bar, i) => (
            <motion.rect
              key={bar.x}
              x={bar.x}
              width={bar.w}
              rx="2"
              fill={i % 2 === 0 ? "#C6F135" : "#8FB01E"}
              initial={{ y: 240, height: 0 }}
              animate={{ y: 240 - bar.h, height: bar.h }}
              transition={{ delay: 0.5 + i * 0.08, duration: 0.5, ease: "easeOut" }}
            />
          ))}
        </motion.g>

        {/* Wheels */}
        <circle cx="95" cy="242" r="16" stroke="#F5F3EC" strokeOpacity="0.85" strokeWidth="2.5" />
        <circle cx="95" cy="242" r="5" fill="#F5F3EC" fillOpacity="0.6" />
        <circle cx="300" cy="242" r="16" stroke="#F5F3EC" strokeOpacity="0.85" strokeWidth="2.5" />
        <circle cx="300" cy="242" r="5" fill="#F5F3EC" fillOpacity="0.6" />
      </svg>
    </div>
  );
}
