'use client';
import React, { useEffect, useRef, useState } from 'react';

const detectors = [
  { id: 1, x: 320, y: 88,  label: 'Master Bedroom',    type: 'Dual-Sensor',    floor: 2 },
  { id: 2, x: 520, y: 88,  label: 'Bedroom 2',         type: 'Dual-Sensor',    floor: 2 },
  { id: 3, x: 420, y: 148, label: 'Upstairs Hallway',  type: 'Ionization',     floor: 2 },
  { id: 4, x: 420, y: 248, label: 'Living Area',       type: 'Photoelectric',  floor: 1 },
  { id: 5, x: 240, y: 248, label: 'Kitchen Perimeter', type: 'Photoelectric',  floor: 1 },
  { id: 6, x: 600, y: 248, label: 'Main Hallway',      type: 'Ionization',     floor: 1 },
  { id: 7, x: 420, y: 348, label: 'Basement Ceiling',  type: 'Dual-Sensor',    floor: 0 },
];

const typeColor: Record<string, string> = {
  'Dual-Sensor':   '#3B82F6',
  'Ionization':    '#94A3B8',
  'Photoelectric': '#F8FAFC',
};

export default function HeroSchematic() {
  const [revealed, setRevealed] = useState(false);
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setRevealed(true);
      let c = 0;
      const iv = setInterval(() => {
        c++;
        setCount(c);
        if (c >= 7) clearInterval(iv);
      }, 260);
    }, 400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      ref={ref}
      className="relative w-full bg-slate-deep border border-silver/10 overflow-hidden"
      style={{ minHeight: 520 }}
    >
      {/* Top bar */}
      <div className="flex items-center justify-between px-6 py-3 border-b border-silver/10">
        <div className="flex items-center gap-3">
          <span className="font-mono-data text-silver text-xs tracking-widest uppercase">Safety System — Network Overview</span>
          <span className="w-1.5 h-1.5 rounded-full bg-amber animate-ping inline-block" />
        </div>
        <div
          className={`flex items-center gap-2 transition-all duration-500 ${revealed ? 'opacity-100' : 'opacity-0'}`}
        >
          <span className="font-mono-data text-xs text-silver uppercase tracking-widest">Status:</span>
          <span
            className="font-mono-data text-cobalt font-bold text-lg"
            style={{
              opacity: count > 0 ? 1 : 0,
              transition: 'opacity 0.3s',
            }}
          >
            {count} of 7
          </span>
          <span className="font-mono-data text-xs text-silver uppercase tracking-widest">sensors ✓</span>
        </div>
      </div>

      {/* SVG schematic */}
      <svg
        viewBox="0 80 840 320"
        className="w-full"
        style={{ height: 420, display: 'block' }}
        preserveAspectRatio="xMidYMid meet"
      >
        {/* House outline — second floor */}
        <path
          d="M200 60 L420 20 L640 60 L640 180 L200 180 Z"
          fill="none"
          stroke="#64748B"
          strokeWidth="1.5"
          strokeDasharray="1000"
          strokeDashoffset={revealed ? 0 : 1000}
          style={{ transition: 'stroke-dashoffset 2s cubic-bezier(0.4,0,0.2,1)' }}
          opacity="0.5"
        />
        {/* First floor */}
        <rect
          x="160" y="180" width="520" height="120"
          fill="none"
          stroke="#64748B"
          strokeWidth="1.5"
          strokeDasharray="1200"
          strokeDashoffset={revealed ? 0 : 1200}
          style={{ transition: 'stroke-dashoffset 2.2s cubic-bezier(0.4,0,0.2,1) 0.2s' }}
          opacity="0.5"
        />
        {/* Basement */}
        <rect
          x="200" y="300" width="440" height="80"
          fill="none"
          stroke="#64748B"
          strokeWidth="1.5"
          strokeDasharray="1000"
          strokeDashoffset={revealed ? 0 : 1000}
          style={{ transition: 'stroke-dashoffset 2s cubic-bezier(0.4,0,0.2,1) 0.4s' }}
          opacity="0.3"
        />
        {/* Floor lines */}
        <line x1="160" y1="180" x2="680" y2="180" stroke="#94A3B8" strokeWidth="0.5" opacity="0.3" />
        <line x1="200" y1="300" x2="640" y2="300" stroke="#94A3B8" strokeWidth="0.5" opacity="0.2" />
        {/* Stair indicator */}
        <path
          d="M580 180 L580 190 L590 190 L590 200 L600 200 L600 210 L610 210 L610 220 L620 220 L620 230 L630 230 L630 240 L640 240"
          fill="none" stroke="#64748B" strokeWidth="1" opacity="0.5"
        />
        <text x="645" y="215" fill="#64748B" fontSize="8" fontFamily="Space Mono">stairs</text>

        {/* Interior walls — floor dividers */}
        <line x1="420" y1="60" x2="420" y2="180" stroke="#64748B" strokeWidth="0.8" strokeDasharray="4 3" opacity="0.4" />
        <line x1="380" y1="180" x2="380" y2="300" stroke="#64748B" strokeWidth="0.8" strokeDasharray="4 3" opacity="0.4" />

        {/* Floor labels */}
        <text x="170" y="110" fill="#64748B" fontSize="9" fontFamily="Space Mono" opacity="0.7">2nd Floor</text>
        <text x="170" y="240" fill="#64748B" fontSize="9" fontFamily="Space Mono" opacity="0.7">1st Floor</text>
        <text x="205" y="345" fill="#64748B" fontSize="9" fontFamily="Space Mono" opacity="0.7">Basement</text>

        {/* Detectors */}
        {detectors.map((d, i) => (
          <g key={d.id} className="detector-dot" style={{ cursor: 'pointer' }}>
            {/* Callout line */}
            <line
              x1={d.x}
              y1={d.y}
              x2={d.x + (d.x < 420 ? -60 : 60)}
              y2={d.y - 28}
              stroke={typeColor[d.type]}
              strokeWidth="0.8"
              opacity={revealed ? 0.6 : 0}
              style={{ transition: `opacity 0.4s ease ${0.6 + i * 0.15}s` }}
            />
            {/* Label box */}
            <rect
              x={d.x < 420 ? d.x - 130 : d.x + 12}
              y={d.y - 42}
              width="116"
              height="28"
              rx="2"
              fill="#0F172A"
              stroke={typeColor[d.type]}
              strokeWidth="0.6"
              opacity={revealed ? 1 : 0}
              style={{ transition: `opacity 0.4s ease ${0.6 + i * 0.15}s` }}
            />
            <text
              x={d.x < 420 ? d.x - 122 : d.x + 18}
              y={d.y - 30}
              fill={typeColor[d.type]}
              fontSize="7.5"
              fontFamily="Space Mono"
              fontWeight="600"
              opacity={revealed ? 1 : 0}
              style={{ transition: `opacity 0.4s ease ${0.6 + i * 0.15}s` }}
            >
              {d.label}
            </text>
            <text
              x={d.x < 420 ? d.x - 122 : d.x + 18}
              y={d.y - 19}
              fill="#64748B"
              fontSize="6.5"
              fontFamily="Space Mono"
              opacity={revealed ? 1 : 0}
              style={{ transition: `opacity 0.4s ease ${0.6 + i * 0.15}s` }}
            >
              {d.type}
            </text>

            {/* Detector circle */}
            <circle
              cx={d.x}
              cy={d.y}
              r="10"
              fill="#0F172A"
              stroke={typeColor[d.type]}
              strokeWidth="1.5"
              opacity={revealed ? 1 : 0}
              style={{ transition: `opacity 0.3s ease ${0.5 + i * 0.15}s` }}
            />
            {/* Number */}
            <text
              x={d.x}
              y={d.y + 3.5}
              textAnchor="middle"
              fill={typeColor[d.type]}
              fontSize="8"
              fontFamily="Space Mono"
              fontWeight="700"
              opacity={revealed ? 1 : 0}
              style={{ transition: `opacity 0.3s ease ${0.5 + i * 0.15}s` }}
            >
              {d.id}
            </text>
            {/* Outer ring */}
            <circle
              cx={d.x}
              cy={d.y}
              r="14"
              fill="none"
              stroke={typeColor[d.type]}
              strokeWidth="0.5"
              opacity={revealed ? 0.3 : 0}
              style={{ transition: `opacity 0.3s ease ${0.7 + i * 0.15}s` }}
            />
          </g>
        ))}
      </svg>

      {/* Legend */}
      <div className="flex items-center gap-6 px-6 pb-5 flex-wrap">
        {[
          { color: '#3B82F6', label: 'Dual-Sensor (Combination)' },
          { color: '#94A3B8', label: 'Ionization' },
          { color: '#F8FAFC', label: 'Photoelectric' },
        ].map((l) => (
          <div key={l.label} className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full border" style={{ borderColor: l.color, backgroundColor: 'transparent' }} />
            <span className="font-mono-data text-xs text-silver">{l.label}</span>
          </div>
        ))}
        <div className="ml-auto font-mono-data text-xs text-silver/60 hidden md:block">
          Cross-section — Standard 2-story + basement
        </div>
      </div>
    </div>
  );
}