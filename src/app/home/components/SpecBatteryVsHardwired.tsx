'use client';
import React, { useEffect, useRef, useState } from 'react';

const rows = [
  { spec: 'Power Source',       battery: '9V / AA cells',         hardwired: '120V AC + battery backup' },
  { spec: 'Service Life',       battery: '7–10 years',            hardwired: '10+ years' },
  { spec: 'Power Resilience',  battery: 'Fails when depleted',    hardwired: 'Backup maintains protection' },
  { spec: 'Network Integration', battery: 'Optional (RF only)',    hardwired: 'Required — all units synchronized' },
  { spec: 'Safety Standards',   battery: 'Limited compliance',     hardwired: 'Full code compliance' },
  { spec: 'Insurance Coverage', battery: '~61% of carriers',      hardwired: '100% of carriers' },
  { spec: 'Building Codes',     battery: 'Retrofit only',         hardwired: 'Required for new construction' },
  { spec: 'Installation',       battery: '~12 min/unit (DIY)',    hardwired: '~45 min/unit (certified)' },
  { spec: 'Total Investment',   battery: '$18–$35/unit',          hardwired: '$95–$145/unit complete' },
];

export default function SpecBatteryVsHardwired() {
  const ref = useRef<HTMLDivElement>(null);
  const [vis, setVis] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVis(true); obs.disconnect(); } },
      { threshold: 0.15 }
    );
    if (ref?.current) obs?.observe(ref?.current);
    return () => obs?.disconnect();
  }, []);

  return (
    <div ref={ref} id="systems" className={`reveal ${vis ? 'visible' : ''}`}>
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-3">
          <span className="font-mono-data text-cobalt text-xs tracking-widest uppercase">Comparison 01</span>
          <div className="flex-1 h-px bg-silver/15" />
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-pearl tracking-tight">
          Battery vs. Hardwired Systems
        </h2>
        <p className="text-silver mt-2 max-w-xl">
          The critical choice that determines insurance acceptance and full regulatory compliance for your property protection system.
        </p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[560px] border-collapse">
          <thead>
            <tr>
              <th className="compare-cell text-left font-mono-data text-xs text-silver/60 uppercase tracking-widest w-48">Specification</th>
              <th className="compare-cell text-left">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-silver/60" />
                  <span className="font-mono-data text-sm font-semibold text-silver">Battery-Only</span>
                </div>
              </th>
              <th className="compare-cell text-left">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-cobalt" />
                  <span className="font-mono-data text-sm font-semibold text-pearl">Hardwired Networked</span>
                  <span className="ml-1 px-2 py-0.5 text-xs font-mono-data bg-cobalt/15 text-cobalt border border-cobalt/30">RECOMMENDED</span>
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            {rows?.map((r, i) => (
              <tr
                key={r?.spec}
                className="hover:bg-silver/5 transition-colors"
                style={{
                  opacity: vis ? 1 : 0,
                  transform: vis ? 'none' : 'translateY(8px)',
                  transition: `opacity 0.4s ease ${0.05 * i}s, transform 0.4s ease ${0.05 * i}s`,
                }}
              >
                <td className="compare-cell font-mono-data text-xs text-silver/70 uppercase tracking-wider">{r?.spec}</td>
                <td className="compare-cell text-sm text-silver/80">{r?.battery}</td>
                <td className="compare-cell text-sm text-pearl font-medium">{r?.hardwired}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}