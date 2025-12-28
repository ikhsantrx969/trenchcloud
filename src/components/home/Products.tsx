"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Server, Bot, Cpu, CheckCircle2, ChevronRight } from 'lucide-react';
import Link from 'next/link';

// --- DATA PRODUK (Sesuai Request) ---
const products = [
  {
    id: 1,
    category: "VPS / INFRASTRUCTURE",
    title: "TACTICAL NODES",
    desc: "Deploy instant Virtual Private Servers on Debian, Ubuntu, or Alpine. Optimized for low-latency operations and stability.",
    specs: ["1 vCPU - 8 vCPU", "Multi-OS Support", "NVMe Storage", "DDoS Protected"],
    price: "Starting at $0 / month",
    priceSub: "(Free Tier Available)",
    icon: <Server size={120} strokeWidth={0.5} />,
    color: "from-red-500 to-orange-600"
  },
  {
    id: 2,
    category: "BOT HOSTING",
    title: "AUTOMATON ENGINE",
    desc: "Specialized containers for WhatsApp, Telegram, and Discord bots. Pre-configured environments with zero downtime.",
    specs: ["Python/NodeJS Ready", "Auto-Restart Mechanism", "24/7 Uptime", "Easy Config"],
    price: "High Availability",
    priceSub: "(Pay as you go)",
    icon: <Bot size={120} strokeWidth={0.5} />,
    color: "from-emerald-500 to-cyan-600" // Hijau dikit biar beda, atau mau merah semua? Gw bikin variasi dikit.
  },
  {
    id: 3,
    category: "GPU COMPUTE (PAID)",
    title: "TESLA COMPUTE GRID",
    desc: "Lease high-performance GPU instances for AI training and heavy inference. Powered by NVIDIA Tesla architecture.",
    specs: ["Tesla T4 / V100", "Cuda Cores Unlocked", "PyTorch Pre-installed", "Dedicated VRAM"],
    price: "Premium Access Only",
    priceSub: "(Contact Sales)",
    icon: <Cpu size={120} strokeWidth={0.5} />,
    color: "from-purple-500 to-indigo-600"
  }
];

export default function Products() {
  const [current, setCurrent] = useState(0);

  // Logic Ganti Slide
  const nextSlide = () => setCurrent((prev) => (prev === products.length - 1 ? 0 : prev + 1));
  const prevSlide = () => setCurrent((prev) => (prev === 0 ? products.length - 1 : prev - 1));

  return (
    <section className="relative py-20 md:py-32 px-4 max-w-7xl mx-auto overflow-hidden">
      
      {/* Header Section */}
      <div className="mb-16 md:mb-24 px-4 border-l-2 border-red-600 pl-6">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-2 tracking-tight">
          DEPLOYMENT <span className="text-zinc-500">ARSENAL</span>
        </h2>
        <p className="text-zinc-400 max-w-xl">
          Select your weapon. Infrastructure designed for stealth and power.
        </p>
      </div>

      {/* CAROUSEL CONTAINER */}
      <div className="relative bg-zinc-900/20 border border-white/5 rounded-3xl p-6 md:p-12 overflow-hidden backdrop-blur-sm">
        
        {/* Background Grid di dalem card */}
        <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          
          {/* --- LEFT: TEXT CONTENT --- */}
          <div className="order-2 lg:order-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
              >
                {/* Category Label */}
                <span className="inline-block text-xs font-mono text-red-400 mb-4 tracking-widest uppercase border border-red-900/30 bg-red-950/20 px-3 py-1 rounded">
                  {products[current].category}
                </span>

                {/* Title */}
                <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">
                  {products[current].title}
                </h3>

                {/* Desc */}
                <p className="text-zinc-400 text-lg leading-relaxed mb-8 h-auto md:h-24">
                  {products[current].desc}
                </p>

                {/* Specs List */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10">
                  {products[current].specs.map((spec, i) => (
                    <div key={i} className="flex items-center gap-2 text-zinc-300 text-sm font-medium">
                      <CheckCircle2 size={16} className="text-red-500" />
                      {spec}
                    </div>
                  ))}
                </div>

                {/* Footer: Price & Button */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pt-6 border-t border-white/5">
                  <div>
                    <div className="text-sm text-zinc-500 mb-1">Estimated Cost</div>
                    <div className="text-2xl font-bold text-white">{products[current].price}</div>
                    <div className="text-xs text-zinc-500">{products[current].priceSub}</div>
                  </div>
                  
                  <Link href="/deploy" className="group flex items-center justify-center gap-2 bg-white text-black px-6 py-3 rounded-lg font-bold hover:bg-zinc-200 transition-all">
                    Deploy Node
                    <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* --- RIGHT: VISUAL / ICON --- */}
          <div className="order-1 lg:order-2 flex justify-center items-center relative min-h-[300px]">
            {/* Navigation Buttons (Floating on Desktop) */}
            <div className="absolute top-0 right-0 flex gap-2 z-20">
              <button onClick={prevSlide} className="p-3 rounded-full border border-white/10 bg-black/50 hover:bg-white hover:text-black text-white transition-all">
                <ArrowLeft size={20} />
              </button>
              <button onClick={nextSlide} className="p-3 rounded-full border border-white/10 bg-black/50 hover:bg-white hover:text-black text-white transition-all">
                <ArrowRight size={20} />
              </button>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.8, rotate: 10 }}
                transition={{ duration: 0.4 }}
                className="relative"
              >
                {/* Glow Effect di belakang Icon */}
                <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r ${products[current].color} blur-[100px] opacity-20 rounded-full`} />
                
                {/* Main Icon */}
                <div className="text-zinc-200 drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]">
                  {products[current].icon}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>

      {/* Progress Bar Bawah */}
      <div className="flex justify-center gap-2 mt-8">
        {products.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              current === idx ? "w-12 bg-red-600" : "w-4 bg-zinc-800 hover:bg-zinc-700"
            }`}
          />
        ))}
      </div>

    </section>
  );
}
