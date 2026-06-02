import React from "react";
import { motion } from "framer-motion";

interface HighlightedCountry {
  name: string;
  flag: string;
  coords: { x: number; y: number }; // Relative SVG positions comfortable away from edges
}

const countries: HighlightedCountry[] = [
  { name: "South Africa", flag: "🇿🇦", coords: { x: 28, y: 82 } },
  { name: "Nigeria", flag: "🇳🇬", coords: { x: 18, y: 56 } },
  { name: "China", flag: "🇨🇳", coords: { x: 82, y: 34 } },
  { name: "Bangladesh", flag: "🇧🇩", coords: { x: 66, y: 44 } },
  { name: "Singapore", flag: "🇸🇬", coords: { x: 74, y: 68 } },
];

const mumbaiHub = {
  name: "Mumbai Hub",
  coords: { x: 48, y: 50 },
};

export function GlobalDistribution() {
  // SVG bezier curve helper
  const getCurvePath = (target: { x: number; y: number }) => {
    const x1 = mumbaiHub.coords.x;
    const y1 = mumbaiHub.coords.y;
    const x2 = target.x;
    const y2 = target.y;

    const dx = x2 - x1;
    const dy = y2 - y1;
    const mx = x1 + dx * 0.5;
    const my = y1 + dy * 0.5 - 12; // curve height offset

    return `M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`;
  };

  return (
    <section id="distribution" className="py-20 lg:py-28 bg-[#0a0f1d] text-white relative overflow-hidden select-none border-t border-white/5">
      {/* Background blueprint grid overlay */}
      <div 
        className="absolute inset-0 opacity-[0.02] pointer-events-none" 
        style={{
          backgroundImage: "linear-gradient(#0055ff 1px, transparent 1px), linear-gradient(90deg, #0055ff 1px, transparent 1px)",
          backgroundSize: "24px 24px"
        }} 
      />

      {/* Subtle radial ambient blue light glowing near India */}
      <div className="absolute top-[48%] left-[55%] -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-[80px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          
          {/* Left Column: Clear & Professional Headline Blocks */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-cobalt block">
                Global Network
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white leading-tight">
                Global Export Distribution
              </h2>
              <p className="text-xl text-gray-300 font-light font-display">
                Mumbai and beyond. Delivering engineered mixtures globally.
              </p>
            </div>

            <p className="text-sm sm:text-base text-gray-400 leading-relaxed font-light">
              We manufacture and load high-purity cylinder mixtures and technical gas safety systems directly from our custom in-house facility in Mumbai, serving world-class installations across key hubs.
            </p>

            {/* Pristine list of active markets */}
            <div className="pt-4 border-t border-white/5 space-y-3">
              <span className="block text-[10px] text-gray-500 uppercase tracking-widest">Active Corridors Delivered</span>
              <div className="flex flex-wrap gap-2">
                {countries.map((c) => (
                  <span 
                    key={c.name}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white/[0.03] border border-white/5 rounded text-xs text-gray-300 font-medium"
                  >
                    <span>{c.flag}</span>
                    <span>{c.name}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Beautiful, Fully Responsive Visual Showcase Map */}
          <div className="lg:col-span-7 w-full">
            <div className="w-full relative bg-slate-950/80 border border-white/5 rounded-xl shadow-2xl p-4 sm:p-5 flex flex-col justify-between min-h-[340px] sm:min-h-0 sm:aspect-[1.5/1]">
              
              {/* Minimalist Top Bar */}
              <div className="flex items-center justify-between border-b border-white/5 pb-2.5">
                <div className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[9px] tracking-widest uppercase font-mono text-gray-400">Logistics Line Status: Active</span>
                </div>
                <span className="font-mono text-[9px] text-gray-600">Export Center: Mumbai, IN</span>
              </div>

              {/* Main SVG Vector Network Overlay */}
              <div className="flex-1 relative overflow-visible my-3 min-h-[220px]">
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                  
                  {/* Concentric reach wave lines from India */}
                  <circle cx={mumbaiHub.coords.x} cy={mumbaiHub.coords.y} r="5" fill="none" stroke="rgba(0, 85, 255, 0.2)" strokeWidth="0.15" />
                  <circle cx={mumbaiHub.coords.x} cy={mumbaiHub.coords.y} r="18" fill="none" stroke="rgba(0, 85, 255, 0.1)" strokeWidth="0.1" />

                  {/* Draw connection curves */}
                  {countries.map((c) => {
                    const path = getCurvePath(c.coords);
                    return (
                      <g key={c.name}>
                        {/* Static connection base line */}
                        <path
                          d={path}
                          fill="none"
                          stroke="rgba(0, 85, 255, 0.25)"
                          strokeWidth="0.4"
                        />
                        {/* Particle streams flowing outward */}
                        <path
                          d={path}
                          fill="none"
                          stroke="rgba(120, 180, 255, 0.82)"
                          strokeWidth="0.5"
                          strokeDasharray="4, 16"
                          style={{
                            animation: "dashMove 3s linear infinite"
                          }}
                        />
                      </g>
                    );
                  })}

                  {/* Mumbai Core Center Hub */}
                  <g transform={`translate(${mumbaiHub.coords.x}, ${mumbaiHub.coords.y})`}>
                    <circle cx="0" cy="0" r="3" fill="none" stroke="var(--color-cobalt)" strokeWidth="0.4" className="animate-ping opacity-60" />
                    <circle cx="0" cy="0" r="1.5" fill="#0E1E3F" stroke="var(--color-cobalt)" strokeWidth="0.6" />
                    <circle cx="0" cy="0" r="0.5" fill="#ffffff" />
                  </g>

                  {/* Target Nodes */}
                  {countries.map((c) => (
                    <g key={c.name} transform={`translate(${c.coords.x}, ${c.coords.y})`}>
                      <circle cx="0" cy="0" r="1.1" fill="#0a0f1d" stroke="rgba(255, 255, 255, 0.6)" strokeWidth="0.35" />
                      <circle cx="0" cy="0" r="0.4" fill="#ffffff" />
                    </g>
                  ))}
                </svg>

                {/* HTML Absolute Label Overlays with adaptive positions */}
                <div 
                  className="absolute p-0.5 px-1.5 bg-[#0a0f1d] border border-cobalt/40 rounded text-[9px] font-medium text-white shadow-lg pointer-events-none z-10 whitespace-nowrap"
                  style={{
                    left: `${mumbaiHub.coords.x}%`,
                    top: `${mumbaiHub.coords.y - 7}%`,
                    transform: "translateX(-50%)"
                  }}
                >
                  🇮🇳 Mumbai Hub
                </div>

                {countries.map((c) => (
                  <div
                    key={c.name}
                    className="absolute bg-black/85 border border-white/5 py-0.5 px-1.5 rounded text-[8.5px] text-gray-300 flex items-center gap-1 shadow-md whitespace-nowrap z-10"
                    style={{
                      left: `${c.coords.x}%`,
                      top: `${c.coords.y + 2.5}%`,
                      transform: "translateX(-50%)"
                    }}
                  >
                    <span>{c.flag}</span>
                    <span>{c.name}</span>
                  </div>
                ))}
              </div>

              {/* Simple Legend Footer */}
              <div className="border-t border-white/5 pt-2.5 flex justify-between items-center text-[8.5px] font-mono text-gray-600">
                <span>ACTIVE EXPORT LINK IN ALL 5 CORRIDORS</span>
                <span>ISO 9001 / ISO 17025 CERTIFIED</span>
              </div>

            </div>
          </div>

        </div>
      </div>

      <style>{`
        @keyframes dashMove {
          0% {
            stroke-dashoffset: 20;
          }
          100% {
            stroke-dashoffset: 0;
          }
        }
      `}</style>
    </section>
  );
}
