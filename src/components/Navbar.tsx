"use client";

import { useEffect, useState } from "react";
import { Phone, Menu, X, ArrowRight } from "lucide-react";
import { business, navLinks } from "@/lib/business";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-charcoal/95 backdrop-blur-sm shadow-[0_1px_0_rgba(255,255,255,0.08)]"
          : "bg-charcoal/0"
      }`}
    >
      <nav className="container-px mx-auto flex max-w-7xl items-center justify-between py-4">
        <a href="#top" className="group flex items-center gap-2.5" aria-label={`${business.name} home`}>
          <span className="flex h-9 w-9 items-center justify-center rounded-sm bg-lime text-charcoal">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M3 8L12 3L21 8" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M5 10V19C5 19.5523 5.44772 20 6 20H18C18.5523 20 19 19.5523 19 19V10" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M9 20V14H15V20" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span className="font-display text-[15px] font-semibold leading-tight tracking-tight text-offwhite sm:text-base">
            Valley Trash
            <span className="block text-[11px] font-normal tracking-[0.16em] text-steel-light font-mono">
              &amp; JUNK REMOVAL
            </span>
          </span>
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="link-underline font-body text-sm font-medium text-offwhite/85 transition-colors hover:text-offwhite"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={business.phoneHref}
            className="flex items-center gap-2 text-sm font-semibold text-offwhite/90 transition-colors hover:text-lime"
          >
            <Phone size={16} strokeWidth={2.4} className="text-lime" />
            {business.phone}
          </a>
          <a
            href="#contact"
            className="group inline-flex items-center gap-1.5 rounded-sm bg-lime px-4 py-2.5 text-sm font-bold text-charcoal transition-transform hover:-translate-y-0.5 hover:shadow-lime"
          >
            Get a Quote
            <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 text-offwhite lg:hidden"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/10 bg-charcoal px-5 pb-8 pt-2 lg:hidden">
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-white/5 py-3.5 font-body text-base font-medium text-offwhite/90"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-col gap-3">
            <a
              href={business.phoneHref}
              className="flex items-center justify-center gap-2 rounded-sm border border-white/15 py-3 text-sm font-semibold text-offwhite"
            >
              <Phone size={16} className="text-lime" />
              Call {business.phone}
            </a>
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="flex items-center justify-center gap-1.5 rounded-sm bg-lime py-3 text-sm font-bold text-charcoal"
            >
              Get a Free Quote
              <ArrowRight size={15} />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
