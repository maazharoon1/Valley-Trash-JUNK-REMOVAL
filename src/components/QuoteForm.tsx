"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, CheckCircle2 } from "lucide-react";
import { business, services } from "@/lib/business";
import { SectionHeading } from "./Services";

export default function QuoteForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    // No backend is configured yet — this simulates submission so the UI
    // can be wired up to a real endpoint (API route, form service, etc.) later.
    window.setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 700);
  };

  return (
    <section id="contact" className="bg-offwhite py-24 sm:py-28">
      <div className="container-px mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Get Started"
              title="Ready to clear it out?"
              description="Tell us what you need removed and we&apos;ll help you figure out the next step."
            />

            <div className="mt-9 flex flex-col gap-4">
              <a
                href={business.phoneHref}
                className="group flex items-center gap-4 border border-charcoal/10 bg-white p-5 transition-colors hover:border-lime-dim"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-charcoal text-lime">
                  <Phone size={18} />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wide text-steel">Call us directly</p>
                  <p className="font-display text-base font-semibold text-charcoal">{business.phone}</p>
                </div>
              </a>
              <a
                href={`mailto:${business.email}`}
                className="group flex items-center gap-4 border border-charcoal/10 bg-white p-5 transition-colors hover:border-lime-dim"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-charcoal text-lime">
                  <Mail size={18} />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wide text-steel">Email us</p>
                  <p className="font-display text-base font-semibold text-charcoal">{business.email}</p>
                </div>
              </a>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55 }}
            className="border border-charcoal/10 bg-white p-6 sm:p-9"
          >
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <CheckCircle2 size={40} className="text-lime-dim" />
                <h3 className="mt-4 font-display text-xl font-semibold text-charcoal">
                  Request received
                </h3>
                <p className="mt-2 max-w-xs text-sm text-steel">
                  Thanks — we&apos;ll be in touch shortly. Need it faster? Call {business.phone}.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <Field label="Full Name" htmlFor="name" required>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Jamie Reynolds"
                    className={inputClass}
                  />
                </Field>
                <Field label="Phone" htmlFor="phone" required>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    placeholder="(907) 555-0123"
                    className={inputClass}
                  />
                </Field>
                <Field label="Email" htmlFor="email" className="sm:col-span-2">
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@email.com"
                    className={inputClass}
                  />
                </Field>
                <Field label="Service Type" htmlFor="service" className="sm:col-span-2">
                  <select id="service" name="service" defaultValue="" className={inputClass}>
                    <option value="" disabled>
                      Select a service
                    </option>
                    {services.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                    <option value="other">Something else</option>
                  </select>
                </Field>
                <Field label="Message" htmlFor="message" className="sm:col-span-2">
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    placeholder="Tell us what needs to go, and any access details we should know about."
                    className={`${inputClass} resize-none`}
                  />
                </Field>

                <button
                  type="submit"
                  disabled={loading}
                  className="mt-1 inline-flex items-center justify-center rounded-sm bg-lime px-6 py-4 text-sm font-bold text-charcoal transition-transform hover:-translate-y-0.5 disabled:opacity-60 sm:col-span-2"
                >
                  {loading ? "Sending..." : "Get My Free Quote"}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const inputClass =
  "w-full border border-charcoal/15 bg-offwhite px-4 py-3 text-sm text-charcoal placeholder:text-steel/60 outline-none transition-colors focus:border-lime-dim";

function Field({
  label,
  htmlFor,
  children,
  required,
  className = "",
}: {
  label: string;
  htmlFor: string;
  children: ReactNode;
  required?: boolean;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-steel">
        {label} {required && <span className="text-lime-dim">*</span>}
      </label>
      {children}
    </div>
  );
}
