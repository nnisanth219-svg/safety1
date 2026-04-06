'use client';
import React, { useEffect, useRef, useState } from 'react';

const detectorTypes = [
  {
    name: 'Photoelectric',
    tagline: 'Slow-smoldering detection',
    color: '#F8FAFC',
    specs: [
      { label: 'Smolder Detection', value: '< 4 min', highlight: true },
      { label: 'Flame Detection',  value: '8–12 min', highlight: false },
      { label: 'False Alarm Rate',           value: 'Low',  highlight: true },
      { label: 'Kitchen Safe',          value: 'YES', highlight: true },
      { label: 'Code Certified',           value: 'YES', highlight: true },
      { label: 'Service Life',                   value: '10 yrs', highlight: false },
    ],
    placement: 'Near kitchens, living areas, attics',
    note: 'Responds to visible combustion particles — optimal for furniture and electrical smoldering scenarios.',
  },
  {
    name: 'Ionization',
    tagline: 'Fast-flame detection',
    color: '#94A3B8',
    specs: [
      { label: 'Smolder Detection', value: '15–30 min', highlight: false },
      { label: 'Flame Detection',  value: '< 3 min', highlight: true },
      { label: 'False Alarm Rate',           value: 'Medium', highlight: false },
      { label: 'Kitchen Safe',          value: 'NO', highlight: false },
      { label: 'Code Certified',           value: 'YES', highlight: true },
      { label: 'Service Life',                   value: '10 yrs', highlight: false },
    ],
    placement: 'Hallways, away from cooking areas',
    note: 'Detects invisible combustion particles from rapid open-flame fires. Maintain 20 ft distance from cooking appliances.',
  },
  {
    name: 'Dual-Sensor',
    tagline: 'Comprehensive protection — standard',
    color: '#3B82F6',
    specs: [
      { label: 'Smolder Detection', value: '< 4 min', highlight: true },
      { label: 'Flame Detection',  value: '< 3 min', highlight: true },
      { label: 'False Alarm Rate',           value: 'Low', highlight: true },
      { label: 'Kitchen Safe',          value: 'Perimeter only', highlight: false },
      { label: 'Code Certified',           value: 'YES', highlight: true },
      { label: 'Service Life',                   value: '10 yrs', highlight: false },
    ],
    placement: 'Bedrooms, stairwells, primary living zones',
    note: 'Combines both detection technologies. Standard installation in all sleeping areas per safety requirements.',
    recommended: true,
  },
];

export default function SpecDetectorTypes() {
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

  return (
    <div ref={ref} id="detectors" className={`reveal ${vis ? 'visible' : ''}`}>
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-3">
          <span className="font-mono-data text-cobalt text-xs tracking-widest uppercase">Technology 02</span>
          <div className="flex-1 h-px bg-silver/15" />
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-pearl tracking-tight">
          Detection Technologies
        </h2>
        <p className="text-silver mt-2 max-w-xl">
          Three advanced sensing technologies for comprehensive fire protection. Strategic placement ensures optimal response times for every scenario.
        </p>
      </div>
      <div className="grid md:grid-cols-3 gap-4">
        {detectorTypes?.map((d, i) => (
          <div
            key={d?.name}
            className={`${d?.recommended ? 'spec-card-highlight' : 'spec-card'} p-6 relative`}
            style={{
              opacity: vis ? 1 : 0,
              transform: vis ? 'none' : 'translateY(20px)',
              transition: `opacity 0.5s ease ${0.15 * i}s, transform 0.5s ease ${0.15 * i}s`,
            }}
          >
            {d?.recommended && (
              <div className="absolute -top-px left-6 right-6 h-px bg-cobalt/60" />
            )}
            {d?.recommended && (
              <span className="absolute top-4 right-4 font-mono-data text-[10px] text-cobalt border border-cobalt/30 px-2 py-0.5 uppercase tracking-widest">
                Preferred
              </span>
            )}

            {/* Detector icon */}
            <div
              className="w-12 h-12 rounded-full border-2 flex items-center justify-center mb-5"
              style={{ borderColor: d?.color }}
            >
              <div className="w-5 h-5 rounded-full border" style={{ borderColor: d?.color }} />
            </div>

            <h3 className="text-pearl font-bold text-xl mb-0.5">{d?.name}</h3>
            <p className="font-mono-data text-xs mb-5" style={{ color: d?.color }}>{d?.tagline}</p>

            {/* Specs */}
            <div className="space-y-2 mb-5">
              {d?.specs?.map((s) => (
                <div key={s?.label} className="flex items-center justify-between py-2 border-b border-silver/10">
                  <span className="font-mono-data text-xs text-silver/70 uppercase tracking-wide">{s?.label}</span>
                  <span
                    className={`font-mono-data text-xs font-semibold ${s?.highlight ? 'text-pearl' : 'text-silver/60'}`}
                  >
                    {s?.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Placement */}
            <div className="bg-slate-deep px-3 py-2 mb-3">
              <span className="font-mono-data text-[10px] text-silver/50 uppercase tracking-widest block mb-1">Optimal Placement</span>
              <span className="text-sm text-silver">{d?.placement}</span>
            </div>
            <p className="text-xs text-silver/60 leading-relaxed">{d?.note}</p>
          </div>
        ))}
      </div>
    </div>
  );
}