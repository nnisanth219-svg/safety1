'use client';
import React, { useEffect, useRef, useState } from 'react';

const compareRows = [
  { metric: 'Installation Duration',             diy: '3–6 hours (research + install)',  pro: '2–3 hours, crew of 2' },
  { metric: 'Compliance Assurance',          diy: 'Self-verified — risk of gaps',     pro: 'Code compliance guaranteed or we return' },
  { metric: 'Documentation',       diy: 'Not provided',                     pro: 'Certificate of completion included' },
  { metric: 'Insurance Coverage',     diy: '~61% of carriers',                 pro: '100% of carriers' },
  { metric: 'Technical Expertise',      diy: 'Requires electrician license (most states)', pro: 'Licensed electricians on crew' },
  { metric: 'Protection Warranty',                 diy: 'Manufacturer only (1–5 yr)',       pro: '12-year labor + manufacturer' },
  { metric: 'Inspection Success',       diy: 'Common — avg 1.4 re-visits',       pro: 'First-visit pass rate: 99%' },
  { metric: 'System Design',       diy: 'Consumer research required',       pro: 'Engineered per safety requirements' },
];

export default function DIYvsProComparisonContent() {
  const ref = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const [vis, setVis] = useState(false);
  const [formVis, setFormVis] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [checklistSubmitted, setChecklistSubmitted] = useState(false);
  const [form, setForm] = useState({ propertyType: '', stories: '', existing: '' });
  const [email, setEmail] = useState('');

  useEffect(() => {
    const obs1 = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVis(true); obs1.disconnect(); } },
      { threshold: 0.1 }
    );
    const obs2 = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setFormVis(true); obs2.disconnect(); } },
      { threshold: 0.1 }
    );
    if (ref.current) obs1.observe(ref.current);
    if (formRef.current) obs2.observe(formRef.current);
    return () => { obs1.disconnect(); obs2.disconnect(); };
  }, []);

  const handleQuote = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleChecklist = (e: React.FormEvent) => {
    e.preventDefault();
    setChecklistSubmitted(true);
  };

  return (
    <div>
      {/* Comparison table */}
      <div ref={ref} className={`reveal ${vis ? 'visible' : ''}`}>
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-3">
            <span className="font-mono-data text-cobalt text-xs tracking-widest uppercase">Final Comparison</span>
            <div className="flex-1 h-px bg-silver/15" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-pearl tracking-tight">
            DIY vs. Professional Installation
          </h2>
          <p className="text-silver mt-2 max-w-xl">
            The difference isn&apos;t just time — it&apos;s the gap between compliance success and costly re-inspections.
          </p>
        </div>

        <div className="overflow-x-auto mb-12">
          <table className="w-full min-w-[520px] border-collapse">
            <thead>
              <tr>
                <th className="compare-cell text-left font-mono-data text-xs text-silver/60 uppercase tracking-widest w-44">Factor</th>
                <th className="compare-cell text-left">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-silver/50" />
                    <span className="font-mono-data text-sm font-semibold text-silver">DIY</span>
                  </div>
                </th>
                <th className="compare-cell text-left">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-cobalt" />
                    <span className="font-mono-data text-sm font-semibold text-pearl">ShieldPoint Professional</span>
                    <span className="ml-1 px-2 py-0.5 text-xs font-mono-data bg-cobalt/15 text-cobalt border border-cobalt/30">RECOMMENDED</span>
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {compareRows.map((r, i) => (
                <tr
                  key={r.metric}
                  className="hover:bg-silver/5 transition-colors"
                  style={{
                    opacity: vis ? 1 : 0,
                    transform: vis ? 'none' : 'translateY(8px)',
                    transition: `opacity 0.4s ease ${0.05 * i}s, transform 0.4s ease ${0.05 * i}s`,
                  }}
                >
                  <td className="compare-cell font-mono-data text-xs text-silver/70 uppercase tracking-wider">{r.metric}</td>
                  <td className="compare-cell text-sm text-silver/80">{r.diy}</td>
                  <td className="compare-cell text-sm text-pearl font-medium">{r.pro}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quote form */}
      <div
        ref={formRef}
        id="quote"
        className={`reveal ${formVis ? 'visible' : ''}`}
      >
        <div className="grid md:grid-cols-2 gap-6">
          {/* Primary CTA form */}
          <div className="spec-card-highlight p-8">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-1.5 h-1.5 bg-cobalt rounded-full" />
              <span className="font-mono-data text-xs text-cobalt uppercase tracking-widest">Primary Action</span>
            </div>
            <h3 className="text-pearl font-bold text-2xl mb-1">Get My Safety Assessment</h3>
            <p className="text-silver text-sm mb-6">
              We&apos;ll send you a fixed-price quote within 2 hours, scoped to your property&apos;s exact protection requirements.
            </p>

            {submitted ? (
              <div className="bg-slate-deep border border-cobalt/30 p-6 text-center">
                <div className="w-10 h-10 bg-cobalt/10 border border-cobalt/30 flex items-center justify-center mx-auto mb-3">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M4 10l4 4 8-8" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <p className="text-pearl font-semibold mb-1">Assessment request received</p>
                <p className="text-silver text-sm">Expect your fixed-price quote within 2 hours. Check your inbox.</p>
              </div>
            ) : (
              <form onSubmit={handleQuote} className="space-y-4">
                <div>
                  <label className="block font-mono-data text-xs text-silver/70 uppercase tracking-widest mb-1.5">
                    Property Type
                  </label>
                  <select
                    required
                    className="form-input w-full px-4 py-3 text-sm"
                    value={form.propertyType}
                    onChange={(e) => setForm({ ...form, propertyType: e.target.value })}
                  >
                    <option value="">Select property type</option>
                    <option value="single-family">Single-Family Home</option>
                    <option value="multi-unit">Multi-Unit / Apartment Building</option>
                    <option value="commercial">Commercial Property</option>
                    <option value="condo">Condo / Townhouse</option>
                  </select>
                </div>

                <div>
                  <label className="block font-mono-data text-xs text-silver/70 uppercase tracking-widest mb-1.5">
                    Number of Stories
                  </label>
                  <select
                    required
                    className="form-input w-full px-4 py-3 text-sm"
                    value={form.stories}
                    onChange={(e) => setForm({ ...form, stories: e.target.value })}
                  >
                    <option value="">Select stories</option>
                    <option value="1">1 story</option>
                    <option value="2">2 stories</option>
                    <option value="3">3 stories</option>
                    <option value="4+">4+ stories</option>
                  </select>
                </div>

                <div>
                  <label className="block font-mono-data text-xs text-silver/70 uppercase tracking-widest mb-1.5">
                    Existing Detectors
                  </label>
                  <select
                    required
                    className="form-input w-full px-4 py-3 text-sm"
                    value={form.existing}
                    onChange={(e) => setForm({ ...form, existing: e.target.value })}
                  >
                    <option value="">Select current setup</option>
                    <option value="none">None / Starting fresh</option>
                    <option value="battery">Battery-only (need hardwire upgrade)</option>
                    <option value="partial-hardwired">Some hardwired, some battery</option>
                    <option value="hardwired-old">Hardwired but aging / non-interconnected</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full bg-cobalt hover:bg-cobalt-dark text-white font-bold py-4 text-sm tracking-wide transition-all duration-200 flex items-center justify-center gap-3 pulse-cobalt hover:scale-105"
                >
                  Get My Safety Assessment
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                <p className="text-xs text-silver/50 text-center font-mono-data">Fixed price. No surprise add-ons. 2-hour response.</p>
              </form>
            )}
          </div>

          {/* Secondary — checklist email capture */}
          <div className="spec-card p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-1.5 h-1.5 bg-silver/50 rounded-full" />
                <span className="font-mono-data text-xs text-silver/60 uppercase tracking-widest">Research Mode</span>
              </div>
              <h3 className="text-pearl font-bold text-2xl mb-1">Download Safety Checklist</h3>
              <p className="text-silver text-sm mb-6">
                Get a PDF of your municipality&apos;s current protection requirements — every placement rule, detector type, and interconnect mandate in one page.
              </p>

              {/* What's inside */}
              <div className="space-y-2.5 mb-6">
                {[
                  'NFPA 72 required placement map',
                  'Detector type by location table',
                  'Hardwired interconnect mandate dates by state',
                  'Insurance carrier acceptance checklist',
                  'Fire marshal inspection checklist',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <div className="w-4 h-4 border border-silver/30 flex items-center justify-center flex-shrink-0">
                      <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                        <path d="M1 4l2 2 4-4" stroke="#94A3B8" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <span className="text-sm text-silver">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {checklistSubmitted ? (
              <div className="bg-slate-deep border border-silver/20 p-5 text-center">
                <p className="text-pearl font-semibold mb-1">Checklist on its way</p>
                <p className="text-silver text-sm">Check your inbox — it arrives within 5 minutes.</p>
              </div>
            ) : (
              <form onSubmit={handleChecklist} className="space-y-3">
                <input
                  type="email"
                  required
                  placeholder="your@email.com"
                  className="form-input w-full px-4 py-3 text-sm"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button
                  type="submit"
                  className="w-full border border-silver/30 hover:border-silver/60 text-pearl font-semibold py-3.5 text-sm tracking-wide transition-all duration-200 flex items-center justify-center gap-2 hover:scale-105"
                >
                  <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
                    <path d="M7.5 2v8M4 7l3.5 3.5L11 7M2 12h11" stroke="#F8FAFC" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Download Safety Checklist
                </button>
                <p className="text-xs text-silver/40 text-center font-mono-data">No spam. Unsubscribe anytime.</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
