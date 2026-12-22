"use client";

import { motion } from 'framer-motion';
import { Award, ArrowUpRight, Lightbulb, MapPin, Rocket } from 'lucide-react';

const facts = [
  { icon: Lightbulb, label: "The Challenge", value: "North East Seva First Innovation Challenge" },
  { icon: MapPin, label: "Hosted By", value: "Assam Innovation & Startup Foundation, Govt. of Assam" },
  { icon: Rocket, label: "The Mission", value: "Real-world problems, solved by innovators building for the North East" },
];

export default function NesficHighlight() {
  return (
    <section
      id="nesfic"
      aria-labelledby="nesfic-heading"
      className="group relative z-10 overflow-hidden bg-[#0b0b0c] text-white border-b-2 border-black pr-font-sans cursor-pointer"
    >
      {/* Whole section is one link to the official NESFIC page */}
      <a
        href="https://startup.assam.gov.in/nesfic26"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Visit the official NESFIC 2026 page (opens in a new tab)"
        className="absolute inset-0 z-20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#ff5400]"
      />
      {/* Glow + grid texture */}
      <div className="pointer-events-none absolute -top-32 -left-32 w-[28rem] h-[28rem] rounded-full bg-[#ff5400]/25 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 right-0 w-[32rem] h-[32rem] rounded-full bg-[#ffb100]/10 blur-[140px]" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="relative w-full mx-auto px-4 sm:px-8 lg:px-16 2xl:px-24 py-16 sm:py-24">
        <div className="flex flex-col lg:flex-row lg:items-center gap-10 lg:gap-16">

          {/* Left: badge + headline */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="lg:w-7/12"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#ff5400]/50 bg-[#ff5400]/10 px-4 py-1.5 font-mono text-[11px] sm:text-xs font-bold uppercase tracking-widest text-[#ff8a3d]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ff5400] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#ff5400]" />
              </span>
              Milestone Unlocked
            </span>

            <h2
              id="nesfic-heading"
              className="mt-6 text-4xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tighter leading-[0.95]"
            >
              Selected for<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff5400] via-[#ff8a00] to-[#ffc83b]">
                NESFIC 2026
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-[#a0aab8] text-sm sm:text-base leading-relaxed font-medium">
              Radix Robotics has qualified for the <strong className="text-white">North East Seva First Innovation Challenge (NESFIC) 2026</strong> —
              the Government of Assam&apos;s flagship innovation challenge, launched by the Hon&apos;ble Chief Minister, that connects
              innovators with government departments and industry to solve real problems facing the North East.
            </p>

            <span
              aria-hidden="true"
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-gradient-to-b from-[#ff6c00] to-[#ee4700] px-6 py-3 text-sm font-bold text-white shadow-[0_8px_20px_rgba(238,71,0,0.35)] transition-transform group-hover:-translate-y-0.5"
            >
              About NESFIC 2026 <ArrowUpRight size={16} strokeWidth={2.5} />
            </span>
          </motion.div>

          {/* Right: certificate-style card */}
          <motion.div
            initial={{ opacity: 0, y: 40, rotate: 2 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, delay: 0.15, type: "spring", bounce: 0.25 }}
            className="lg:w-5/12"
          >
            <div className="relative rounded-2xl border-2 border-[#ff5400]/40 bg-gradient-to-br from-[#161618] to-[#0b0b0c] p-6 sm:p-8 shadow-[0_30px_60px_-20px_rgba(255,84,0,0.35)]">
              <div className="absolute -top-5 -right-5 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#ffc83b] to-[#ff5400] text-black shadow-lg">
                <Award size={30} strokeWidth={2} />
              </div>

              <span className="font-mono text-xs uppercase tracking-widest text-white/40">Qualified · 2026</span>
              <div className="mt-2 text-2xl sm:text-3xl font-black uppercase tracking-tight">NESFIC Innovator</div>

              <ul className="mt-6 space-y-5">
                {facts.map(({ icon: Icon, label, value }) => (
                  <li key={label} className="flex gap-4 border-t border-white/10 pt-5">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#ff5400]/15 text-[#ff8a3d]">
                      <Icon size={18} strokeWidth={2} />
                    </span>
                    <div>
                      <div className="font-mono text-[11px] uppercase tracking-widest text-white/40">{label}</div>
                      <div className="mt-1 text-sm sm:text-base font-semibold text-white/90 leading-snug">{value}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
