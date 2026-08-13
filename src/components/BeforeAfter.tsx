"use client";

import { useCallback, useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";
import { SectionHeading } from "./Services";

export default function BeforeAfter() {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(98, Math.max(2, pct)));
  }, []);

  return (
    <section className="bg-offwhite py-24 sm:py-28">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="The Transformation"
          title="See the difference a single haul makes"
          description="Drag the divider — this is the kind of space we clear out on a typical job."
        />

        <div
          ref={containerRef}
          className="relative mt-14 aspect-[16/10] w-full max-w-4xl touch-none select-none overflow-hidden rounded-sm border border-charcoal/10 sm:aspect-[16/8]"
          onMouseMove={(e) => dragging.current && updateFromClientX(e.clientX)}
          onMouseDown={(e) => {
            dragging.current = true;
            updateFromClientX(e.clientX);
          }}
          onMouseUp={() => (dragging.current = false)}
          onMouseLeave={() => (dragging.current = false)}
          onTouchMove={(e) => updateFromClientX(e.touches[0].clientX)}
          onTouchStart={(e) => updateFromClientX(e.touches[0].clientX)}
        >
          {/* AFTER layer (base) */}
          <div className="absolute inset-0">
            <CleanRoomIllustration />
            <span className="absolute left-4 top-4 rounded-sm bg-lime px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wide text-charcoal">
              After
            </span>
          </div>

          {/* BEFORE layer (clipped via clip-path so the illustration never rescales) */}
          <div
            className="absolute inset-0"
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          >
            <ClutteredRoomIllustration />
            <span className="absolute left-4 top-4 rounded-sm bg-charcoal px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wide text-offwhite">
              Before
            </span>
          </div>

          {/* Divider handle */}
          <div
            className="absolute inset-y-0 z-10 w-0.5 bg-offwhite"
            style={{ left: `${position}%` }}
          >
            <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-offwhite text-charcoal shadow-lg">
              <MoveHorizontal size={18} />
            </div>
          </div>
        </div>

        <p className="mt-4 max-w-4xl font-mono text-xs uppercase tracking-wide text-steel">
          Illustrative example — actual results vary by job.
        </p>
      </div>
    </section>
  );
}

function ClutteredRoomIllustration() {
  return (
    <svg viewBox="0 0 800 500" className="h-full w-full" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <rect width="800" height="500" fill="#EAE7DC" />
      <rect y="380" width="800" height="120" fill="#DAD5C4" />
      {[
        { x: 60, y: 260, w: 90, h: 120 },
        { x: 170, y: 300, w: 70, h: 80 },
        { x: 260, y: 220, w: 110, h: 160 },
        { x: 400, y: 280, w: 60, h: 100 },
        { x: 480, y: 240, w: 100, h: 140 },
        { x: 610, y: 300, w: 80, h: 80 },
        { x: 700, y: 260, w: 60, h: 120 },
      ].map((b, i) => (
        <rect
          key={i}
          x={b.x}
          y={b.y}
          width={b.w}
          height={b.h}
          fill={i % 2 === 0 ? "#B7B09A" : "#C7C1AD"}
          stroke="#8F8A76"
          strokeWidth="2"
        />
      ))}
      {[120, 230, 340, 450, 560, 670].map((x, i) => (
        <line key={i} x1={x} y1="200" x2={x + 30} y2="200" stroke="#8F8A76" strokeWidth="3" strokeDasharray="4 4" opacity="0.4" />
      ))}
    </svg>
  );
}

function CleanRoomIllustration() {
  return (
    <svg viewBox="0 0 800 500" className="h-full w-full" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <rect width="800" height="500" fill="#F5F3EC" />
      <rect y="380" width="800" height="120" fill="#E9E6DB" />
      <line x1="0" y1="380" x2="800" y2="380" stroke="#D7D2C2" strokeWidth="2" />
      <rect x="60" y="300" width="130" height="80" rx="4" fill="#FFFFFF" stroke="#D7D2C2" strokeWidth="2" />
      <rect x="620" y="140" width="140" height="240" rx="4" fill="#FFFFFF" stroke="#D7D2C2" strokeWidth="2" />
      <circle cx="400" cy="120" r="30" fill="#C6F135" opacity="0.15" />
    </svg>
  );
}
