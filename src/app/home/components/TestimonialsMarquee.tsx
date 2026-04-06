'use client';
import React, { useRef, useEffect, useState } from 'react';

const testimonials = [
  {
    quote: "Safety inspector approved all 28 units on first visit. Remarkable efficiency and attention to detail throughout the entire property.",
    name: "Patricia Okonkwo",
    role: "Facility Director, 28-unit complex — Chicago, IL",
    stat: "28 units / 1 visit",
  },
  {
    quote: "Insurance requirements seemed impossible until ShieldPoint designed our complete protection system. Full coverage achieved in record time.",
    name: "James Sorensen",
    role: "Property Owner — Portland, OR",
    stat: "4 days to coverage",
  },
  {
    quote: "The team provided comprehensive documentation and walked us through every safety feature. Perfect preparation for our regulatory review.",
    name: "Maria Delgado-Reyes",
    role: "Building Manager, 6 properties — Denver, CO",
    stat: "6 properties / audit passed",
  },
  {
    quote: "Managing 160 units across four locations, ShieldPoint streamlined our entire safety upgrade. Zero compliance issues post-installation.",
    name: "Trevor Nakamura",
    role: "Portfolio Manager, Eastside Properties — Seattle, WA",
    stat: "160 units / 12 days",
  },
  {
    quote: "Professional installation with strategic sensor placement. The system integration exceeded our expectations for comprehensive protection.",
    name: "Sandra Mitchell",
    role: "Homeowner — Atlanta, GA",
    stat: "First inspection success",
  },
  {
    quote: "Previous DIY attempts failed repeatedly. ShieldPoint's certified solution provided immediate insurance acceptance and complete peace of mind.",
    name: "Devon Harrington",
    role: "Property Owner — Austin, TX",
    stat: "Instant coverage approval",
  },
];

export default function TestimonialsMarquee() {
  const ref = useRef<HTMLDivElement>(null);
  const [vis, setVis] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVis(true); obs.disconnect(); } },
      { threshold: 0.1 }
    );
    if (ref?.current) obs?.observe(ref?.current);
    return () => obs?.disconnect();
  }, []);

  const doubled = [...testimonials, ...testimonials];

  return (
    <div ref={ref} id="reviews" className={`reveal ${vis ? 'visible' : ''}`}>
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-3">
          <span className="font-mono-data text-cobalt text-xs tracking-widest uppercase">Success Stories</span>
          <div className="flex-1 h-px bg-silver/15" />
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-pearl tracking-tight">
          Protection Delivered. Compliance Achieved.
        </h2>
      </div>
      <div className="overflow-hidden -mx-6 md:-mx-0">
        <div className="flex gap-5 marquee-track" style={{ width: 'max-content' }}>
          {doubled?.map((t, i) => (
            <div
              key={i}
              className="spec-card p-6 flex-shrink-0 w-80 md:w-96 flex flex-col justify-between"
            >
              {/* Stat badge */}
              <div className="flex items-center gap-2 mb-4">
                <div className="w-1.5 h-1.5 bg-cobalt rounded-full" />
                <span className="font-mono-data text-xs text-cobalt uppercase tracking-widest">{t?.stat}</span>
              </div>
              <p className="text-pearl text-sm leading-relaxed flex-1 mb-5">
                &ldquo;{t?.quote}&rdquo;
              </p>
              <div className="pt-4 border-t border-silver/10">
                <div className="font-semibold text-pearl text-sm">{t?.name}</div>
                <div className="font-mono-data text-xs text-silver/60 mt-0.5">{t?.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}