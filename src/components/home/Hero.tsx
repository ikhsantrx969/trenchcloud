"use client";

import { useState } from 'react';
import { ArrowRight, Terminal, ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

// --- DATA DARI WORKER INSTRUCTION FILE ---
const features = [
  {
    id: 1,
    title: "TACTICAL NODES (VPS)",
    desc: "Deploy instant Virtual Private Servers on Debian, Ubuntu, or Alpine. Optimized for low-latency operations.",
    specs: "1 vCPU - 8 vCPU | Multi-OS Support",
    price: "Starting at $0 / month"
  },
  {
    id: 2,
    title: "AUTOMATON ENGINE",
    desc: "Specialized containers for WhatsApp, Telegram, and Discord bots. Pre-configured environments with zero downtime.",
    specs: "Python/NodeJS Ready | Auto-Restart",
    price: "High Availability Architecture"
  },
  {
    id: 3,
    title: "TESLA COMPUTE GRID",
    desc: "Lease high-performance GPU instances for AI training and heavy inference. Powered by NVIDIA Tesla architecture.",
    specs: "Tesla T4 / V100 | CUDA Cores Unlocked",
    price: "Premium Access Only"
  }
];

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % features.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + features.length) % features.length);
  };

  return (
    <section className="relative px-4 pt-20 pb-16 md:pt-32 md:pb-24 max-w-6xl mx-auto text-center mt-6 md:mt-10">
      
      {/* --- HERO CONTENT UTAMA --- */}
      
      {/* Badge (Udah dibenerin className-nya) */}
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-red-500/20 bg-red-500/5 text-[10px] md:text-xs text-red-300 mb-8 font-mono tracking-wide hover:bg-red-500/10 transition-colors cursor-default">
        <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span>
        SYSTEM STATUS: ONLINE
      </div>
      
      {/* Headline */}
      <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 leading-[1.1]">
        Beyond the <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-br from-white via-zinc-200 to-zinc-600">
          Firewall.
        </span>
      </h1>
      
      {/* Sub-headline */}
      <p className="text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto mb-10 leading-relaxed px-4">
        Deploy stealth infrastructure, manage secure tunnels, and automate digital harvesting. 
        <span className="text-zinc-200"> No logs. No traces. Just uptime.</span>
      </p>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row justify-center gap-4 px-4 mb-20">
        <Link href="/deploy" className="bg-white text-black px-8 py-3 rounded-full font-semibold hover:bg-zinc-200 transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(255,255,255,0.1)]">
          Start Operations <ArrowRight size={16} />
        </Link>
        <Link href="/docs" className="text-zinc-400 hover:text-white px-8 py-3 font-medium transition-all flex items-center justify-center gap-2 border-b border-transparent hover:border-white/20">
          <Terminal size={16} /> Documentation
        </Link>
      </div>


      {/* --- FEATURE CAROUSEL (NYAMBUNG DISINI) --- */}
      {/* ID PRODUCTS DITARUH DISINI BIAR SCROLLNYA PAS */}
      <div id="products" className="border-t border-white/5 pt-10 max-w-4xl mx-auto relative">
        
        <div className="flex items-center justify-between gap-4">
          
          {/* Tombol Kiri */}
          <button 
            onClick={prevSlide}
            className="p-2 text-zinc-600 hover:text-red-500 transition-colors hover:bg-white/5 rounded-full"
          >
            <ChevronLeft size={24} />
          </button>

          {/* Area Text (Animated) */}
          <div className="flex-1 min-h-[120px] flex flex-col items-center justify-center overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="space-y-3"
              >
                {/* Title Slide */}
                <h3 className="text-sm md:text-base font-bold text-red-500 tracking-widest uppercase font-mono">
                  {features[currentIndex].title}
                </h3>
                
                {/* Description */}
                <p className="text-zinc-300 text-sm md:text-lg font-medium max-w-lg mx-auto leading-relaxed">
                  {features[currentIndex].desc}
                </p>

                {/* Specs & Price (Baris Bawah) */}
                <div className="flex flex-wrap justify-center gap-4 text-xs md:text-sm text-zinc-500 font-mono pt-1">
                  <span className="border-r border-zinc-800 pr-4">
                    spec: [{features[currentIndex].specs}]
                  </span>
                  <span className="text-zinc-400">
                    price: {features[currentIndex].price}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Tombol Kanan */}
          <button 
            onClick={nextSlide}
            className="p-2 text-zinc-600 hover:text-red-500 transition-colors hover:bg-white/5 rounded-full"
          >
            <ChevronRight size={24} />
          </button>

        </div>

        {/* Indikator Titik-titik */}
        <div className="flex justify-center gap-2 mt-6">
          {features.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-1 rounded-full transition-all duration-300 ${
                idx === currentIndex ? 'w-8 bg-red-600' : 'w-2 bg-zinc-800 hover:bg-zinc-700'
              }`}
            />
          ))}
        </div>

      </div>

    </section>
  );
}
