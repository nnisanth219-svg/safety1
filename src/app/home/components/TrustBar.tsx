import React from 'react';

const stats = [
  { value: '99%', label: 'Inspection success rate' },
  { value: '5,800+', label: 'Systems deployed' },
  { value: '100%', label: 'Code compliance' },
  { value: '12 yr', label: 'Equipment warranty' },
];

export default function TrustBar() {
  return (
    <div className="border-y border-silver/10 py-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-0 divide-x divide-silver/10">
        {stats?.map((s, i) => (
          <div key={i} className="px-6 py-2 text-center">
            <div className="font-mono-data text-2xl md:text-3xl font-bold text-cobalt mb-0.5">
              {s?.value}
            </div>
            <div className="font-mono-data text-xs text-silver/70 uppercase tracking-widest">
              {s?.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}