import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSchematic from './components/HeroSchematic';
import SpecBatteryVsHardwired from './components/SpecBatteryVsHardwired';
import SpecDetectorTypes from './components/SpecDetectorTypes';
import TestimonialsMarquee from './components/TestimonialsMarquee';
import DIYvsProComparison from './components/DIYvsProComparison';
import TrustBar from './components/TrustBar';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate text-pearl">
      <Header />
      <main>
        {/* ── HERO ─────────────────────────────────────────────────── */}
        <section className="pt-20">
          {/* Above-schematic headline */}
          <div className="max-w-6xl mx-auto px-6 pt-16 pb-12">
            <div className="grid md:grid-cols-2 gap-8 items-end">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-1.5 h-1.5 bg-amber rounded-full" />
                  <span className="font-mono-data text-xs text-amber uppercase tracking-widest">
                    Certified · Code-Compliant · Insured Technicians
                  </span>
                </div>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-pearl tracking-tight leading-[1.02]">
                  Every sensor calibrated.<br />
                  Every system <span className="text-cobalt">protected.</span>
                </h1>
              </div>
              <div className="md:text-right">
                <p className="text-silver text-xl leading-relaxed max-w-md md:ml-auto">
                  We engineer advanced fire detection networks, precision-install life safety equipment, and ensure every monitoring station communicates flawlessly during emergency scenarios.
                </p>
                <div className="mt-8 flex items-center gap-6 md:justify-end">
                  <a
                    href="#quote"
                    className="inline-flex items-center gap-3 bg-cobalt hover:bg-cobalt-dark text-white font-semibold px-8 py-4 text-base transition-all duration-200 pulse-cobalt hover:scale-105"
                  >
                    Get My Safety Assessment
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path d="M3 7h8M8 4l3 3-3 3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </a>
                  <a
                    href="#systems"
                    className="text-silver hover:text-pearl text-base font-medium transition-colors flex items-center gap-2"
                  >
                    Explore solutions
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path d="M6 2v8M2 8l4 2 4-2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Schematic infographic */}
          <div className="max-w-6xl mx-auto px-6 pb-0">
            <HeroSchematic />
          </div>
        </section>

        {/* ── TRUST BAR ─────────────────────────────────────────────── */}
        <div className="max-w-6xl mx-auto px-6 mt-12">
          <TrustBar />
        </div>

        {/* ── WHO WE SERVE ──────────────────────────────────────────── */}
        <section className="max-w-6xl mx-auto px-6 py-20">
          <div className="flex items-center gap-3 mb-8">
            <span className="font-mono-data text-cobalt text-xs tracking-widest uppercase">Who We Protect</span>
            <div className="flex-1 h-px bg-silver/15" />
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: (
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <rect x="2" y="8" width="16" height="10" rx="1" stroke="#3B82F6" strokeWidth="1.3" />
                    <path d="M6 8V6a4 4 0 018 0v2" stroke="#3B82F6" strokeWidth="1.3" strokeLinecap="round" />
                    <circle cx="10" cy="13" r="1.5" fill="#3B82F6" />
                  </svg>
                ),
                title: 'Facility Directors',
                desc: 'Managing safety compliance across multiple properties before annual inspections. We provide comprehensive assessments and unified certification documentation.',
                tag: 'Compliance-focused',
              },
              {
                icon: (
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M10 2L18 8v10H2V8L10 2Z" stroke="#3B82F6" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                    <rect x="7" y="12" width="6" height="6" stroke="#3B82F6" strokeWidth="1.3" />
                  </svg>
                ),
                title: 'Homeowners',
                desc: 'Facing insurance requirements after property purchase. Our integrated detection systems meet all carrier standards and provide comprehensive protection.',
                tag: 'Insurance-required',
              },
              {
                icon: (
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M3 17V5a1 1 0 011-1h12a1 1 0 011 1v12" stroke="#3B82F6" strokeWidth="1.3" strokeLinecap="round" />
                    <path d="M1 17h18" stroke="#3B82F6" strokeWidth="1.3" strokeLinecap="round" />
                    <rect x="8" y="9" width="4" height="8" stroke="#3B82F6" strokeWidth="1.3" />
                  </svg>
                ),
                title: 'Building Owners',
                desc: 'Properties requiring upgraded life safety systems under new regulations. We navigate permitting requirements and ensure full code compliance.',
                tag: 'Regulation-driven',
              },
            ]?.map((card) => (
              <div key={card?.title} className="spec-card p-8">
                <div className="flex items-start justify-between mb-6">
                  <div className="w-10 h-10 bg-cobalt/10 border border-cobalt/20 flex items-center justify-center">
                    {card?.icon}
                  </div>
                  <span className="font-mono-data text-[10px] text-cobalt/70 uppercase tracking-widest border border-cobalt/20 px-2 py-0.5">
                    {card?.tag}
                  </span>
                </div>
                <h3 className="text-pearl font-bold text-xl mb-3">{card?.title}</h3>
                <p className="text-silver text-base leading-relaxed">{card?.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── SPEC SHEET 01 — BATTERY vs HARDWIRED ─────────────────── */}
        <section className="max-w-6xl mx-auto px-6 py-20 border-t border-silver/10">
          <SpecBatteryVsHardwired />
        </section>

        {/* ── SPEC SHEET 02 — DETECTOR TYPES ───────────────────────── */}
        <section className="max-w-6xl mx-auto px-6 py-20 border-t border-silver/10">
          <SpecDetectorTypes />
        </section>

        {/* ── PROCESS — HOW IT WORKS ────────────────────────────────── */}
        <section className="max-w-6xl mx-auto px-6 py-20 border-t border-silver/10">
          <div className="flex items-center gap-3 mb-8">
            <span className="font-mono-data text-cobalt text-xs tracking-widest uppercase">The Process</span>
            <div className="flex-1 h-px bg-silver/15" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-pearl tracking-tight mb-12">
            From Assessment to Full Protection — One Week
          </h2>
          <div className="grid md:grid-cols-4 gap-0 border border-silver/15">
            {[
              {
                step: '01',
                title: 'Safety Assessment',
                time: '< 2 hours',
                desc: 'Share your property details and current safety setup. We analyze requirements and deliver a comprehensive protection plan with fixed pricing.',
              },
              {
                step: '02',
                title: 'Permit Processing',
                time: 'Day 1–2',
                desc: 'Our team handles all electrical permits and regulatory filings. Most jurisdictions approve residential safety upgrades within 48 hours.',
              },
              {
                step: '03',
                title: 'System Installation',
                time: 'Day 2–4',
                desc: 'Certified technicians install and network all detection equipment. Every sensor is tested and integrated into your monitoring infrastructure.',
              },
              {
                step: '04',
                title: 'System Commissioning',
                time: 'Day of install',
                desc: 'We demonstrate full system functionality and provide certification documentation. You receive complete compliance records for insurers and authorities.',
              },
            ]?.map((s, i) => (
              <div
                key={s?.step}
                className={`p-8 ${i < 3 ? 'border-r border-silver/15' : ''} relative`}
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono-data text-3xl font-bold text-cobalt/20">{s?.step}</span>
                  <span className="font-mono-data text-[10px] text-silver/50 uppercase tracking-widest bg-slate-deep px-2 py-1">{s?.time}</span>
                </div>
                <h3 className="text-pearl font-semibold text-lg mb-3">{s?.title}</h3>
                <p className="text-silver text-base leading-relaxed">{s?.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── TESTIMONIALS ─────────────────────────────────────────── */}
        <section className="max-w-6xl mx-auto px-6 py-20 border-t border-silver/10">
          <TestimonialsMarquee />
        </section>

        {/* ── DIY vs PRO + FORMS ────────────────────────────────────── */}
        <section className="max-w-6xl mx-auto px-6 py-20 border-t border-silver/10">
          <DIYvsProComparison />
        </section>

        {/* ── BOTTOM CTA STRIP ─────────────────────────────────────── */}
        <section className="bg-slate-deep border-y border-silver/10 py-16">
          <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <p className="font-mono-data text-xs text-amber uppercase tracking-widest mb-2">Protection ready</p>
              <h2 className="text-2xl md:text-4xl font-bold text-pearl">
                Advanced safety when every second counts
              </h2>
            </div>
            <a
              href="#quote"
              className="flex-shrink-0 inline-flex items-center gap-4 bg-cobalt hover:bg-cobalt-dark text-white font-bold px-10 py-5 text-base tracking-wide transition-all duration-200 pulse-cobalt hover:scale-105"
            >
              Get My Safety Assessment
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}