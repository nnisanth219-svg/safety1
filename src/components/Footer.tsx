import React from 'react';

export default function Footer() {
  return (
    <footer className="border-t border-silver/10 py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Logo + links */}
        <div className="flex items-center gap-6 flex-wrap justify-center md:justify-start">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 bg-cobalt flex items-center justify-center">
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path d="M5 1L9 9H1L5 1Z" fill="white" />
              </svg>
            </div>
            <span className="text-pearl font-bold text-sm tracking-tight">ShieldPoint</span>
          </div>
          {['Services', 'Compliance', 'Privacy', 'Terms']?.map((l) => (
            <a key={l} href="#" className="text-silver hover:text-pearl transition-colors text-sm font-medium">
              {l}
            </a>
          ))}
        </div>

        {/* Social + copyright */}
        <div className="flex items-center gap-5 text-silver">
          {/* Phone */}
          <a href="tel:+18005550199" className="hover:text-pearl transition-colors text-sm font-mono-data">
            (800) 555-0199
          </a>
          <span className="text-silver/40">·</span>
          <span className="text-sm">© 2026 ShieldPoint Safety Solutions</span>
        </div>
      </div>
    </footer>
  );
}