import { Phone, MapPin } from "lucide-react";
import { business, navLinks } from "@/lib/business";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-charcoal py-14">
      <div className="container-px mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-sm bg-lime text-charcoal">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M3 8L12 3L21 8" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M5 10V19C5 19.5523 5.44772 20 6 20H18C18.5523 20 19 19.5523 19 19V10" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span className="font-display text-base font-semibold text-offwhite">
                {business.name}
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-steel-light">
              Local junk removal and hauling for Big Lake, Alaska and the surrounding Mat-Su Valley.
            </p>
          </div>

          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-steel-light">
              Navigate
            </p>
            <ul className="mt-4 flex flex-col gap-2.5">
              <li>
                <a href="#top" className="text-sm text-offwhite/80 transition-colors hover:text-lime">
                  Home
                </a>
              </li>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-offwhite/80 transition-colors hover:text-lime">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-steel-light">
              Contact
            </p>
            <div className="mt-4 flex flex-col gap-3">
              <a href={business.phoneHref} className="flex items-start gap-2.5 text-sm text-offwhite/80 transition-colors hover:text-lime">
                <Phone size={16} className="mt-0.5 shrink-0 text-lime" />
                {business.phone}
              </a>
              <div className="flex items-start gap-2.5 text-sm text-offwhite/80">
                <MapPin size={16} className="mt-0.5 shrink-0 text-lime" />
                <span>
                  {business.address.line1}
                  <br />
                  {business.address.line2}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 sm:flex-row">
          <p className="font-mono text-xs text-steel-light">
            © {year} {business.name}. All rights reserved.
          </p>
          <p className="font-mono text-xs text-steel-light">
            Big Lake, AK
          </p>
        </div>
      </div>
    </footer>
  );
}
