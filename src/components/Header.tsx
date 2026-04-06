'use client';
import React, { useState, useEffect } from 'react';


export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-slate-deep/95 backdrop-blur-md border-b border-silver/10' :'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 bg-cobalt flex items-center justify-center flex-shrink-0">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M8 2L14 13H2L8 2Z" fill="white" />
            </svg>
          </div>
          <span className="font-sans font-700 text-pearl tracking-tight text-xl" style={{ fontWeight: 700 }}>
            ShieldPoint
          </span>
        </div>

        {/* Nav */}
        <nav className="hidden md:flex items-center gap-10">
          {[
            { label: 'Solutions', href: '#systems' },
            { label: 'Technology', href: '#detectors' },
            { label: 'Success Stories', href: '#reviews' },
          ]?.map((item) => (
            <a
              key={item?.label}
              href={item?.href}
              className="text-silver hover:text-pearl transition-colors text-base font-medium tracking-wide"
            >
              {item?.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
          <a
            href="#quote"
            className="hidden md:inline-flex items-center gap-3 bg-cobalt hover:bg-cobalt-dark text-white text-base font-semibold px-7 py-3 transition-all duration-200 pulse-cobalt hover:scale-105"
          >
            Get Assessment
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M3 7h8M8 4l3 3-3 3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
      </div>
    </header>
  );
}