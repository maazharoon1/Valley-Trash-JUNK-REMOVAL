"use client";

import { Phone, FileText } from "lucide-react";
import { business } from "@/lib/business";

export default function MobileStickyCTA() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-white/10 bg-charcoal lg:hidden">
      <a
        href={business.phoneHref}
        className="flex items-center justify-center gap-2 border-r border-white/10 py-3.5 text-sm font-bold text-offwhite"
      >
        <Phone size={16} className="text-lime" />
        Call Now
      </a>
      <a
        href="#contact"
        className="flex items-center justify-center gap-2 bg-lime py-3.5 text-sm font-bold text-charcoal"
      >
        <FileText size={16} />
        Get a Quote
      </a>
    </div>
  );
}
