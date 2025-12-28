"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, AlertTriangle } from "lucide-react";
import { motion } from "framer-motion";

export default function CTA() {
  return (
    <section className="py-20 px-4 bg-[#050505] relative overflow-hidden">
      
      {/* Container Utama */}
      <div className="max-w-6xl mx-auto">
        
        {/* CARD CONTAINER (Gradient Border & Glow) */}
        <div className="relative rounded-3xl border border-white/10 bg-gradient-to-br from-zinc-900/50 to-black overflow-hidden shadow-[0_0_50px_rgba(220,38,38,0.1)] group hover:shadow-[0_0_80px_rgba(220,38,38,0.2)] transition-shadow duration-500">
          
          {/* Background Grid Pattern (Samar di dalem card) */}
          <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
          
          <div className="flex flex-col md:flex-row items-center relative z-10">
            
            {/* --- KOLOM KIRI: TEKS & OFFER --- */}
            <div className="w-full md:w-3/5 p-8 md:p-16 text-left">
              
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 uppercase tracking-tight leading-none">
                Initialize Your <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-800">
                  First Node
                </span>
              </h2>

              <p className="text-zinc-400 text-base md:text-lg mb-8 leading-relaxed max-w-lg">
                Deploy a Nano-Instance immediately. Perfect for lightweight scavengers, listeners, and relay bots. 
                <span className="text-zinc-200 font-medium"> No credit card required for entry-level access.</span>
              </p>

              {/* THE RULES (List Specs) */}
              <div className="space-y-4 mb-10 bg-black/40 p-6 rounded-xl border border-white/5 backdrop-blur-sm">
                <div className="flex items-center gap-3 text-zinc-300">
                  <CheckCircle2 size={20} className="text-emerald-500 flex-shrink-0" />
                  <span className="font-mono text-sm">1 vCPU / 512MB RAM (Nano)</span>
                </div>
                <div className="flex items-center gap-3 text-zinc-300">
                  <CheckCircle2 size={20} className="text-emerald-500 flex-shrink-0" />
                  <span className="font-mono text-sm">Shared IPv4 (NAT Tunnel)</span>
                </div>
                <div className="flex items-center gap-3 text-red-300">
                  <AlertTriangle size={20} className="text-red-500 flex-shrink-0" />
                  <span className="font-mono text-sm font-bold">Strict Policy: No mining, no abuse.</span>
                </div>
              </div>

              {/* BUTTON */}
              <Link 
                href="/deploy" 
                className="inline-flex items-center gap-2 bg-white text-black px-8 py-4 rounded-lg font-bold hover:bg-zinc-200 transition-all shadow-[0_0_20px_rgba(255,255,255,0.2)] active:scale-95"
              >
                [ DEPLOY NOW ] <ArrowRight size={18} />
              </Link>

              {/* DISCLAIMER */}
              <p className="mt-8 text-[10px] md:text-xs text-zinc-600 italic">
                *This tactical offer applies to new operatives only. Multi-account abuse will result in an immediate permaban.
              </p>

            </div>

            {/* --- KOLOM KANAN: VEKTOR SERVER (SVG CODE) --- */}
            <div className="w-full md:w-2/5 h-64 md:h-auto bg-gradient-to-b from-red-950/20 to-black flex items-center justify-center border-t md:border-t-0 md:border-l border-white/5 relative overflow-hidden">
              
              {/* Efek Lampu Merah Ambient */}
              <div className="absolute inset-0 bg-red-600/10 blur-[50px] animate-pulse" />

              {/* SVG Server Illustration (Abstract Cyber Rack) */}
              <motion.svg
                viewBox="0 0 200 200"
                className="w-48 h-48 md:w-64 md:h-64 drop-shadow-[0_0_30px_rgba(220,38,38,0.4)]"
                initial={{ y: 10, opacity: 0.8 }}
                animate={{ y: -10, opacity: 1 }}
                transition={{ repeat: Infinity, repeatType: "reverse", duration: 3, ease: "easeInOut" }}
              >
                {/* Rak Server Luar */}
                <rect x="40" y="20" width="120" height="160" rx="4" fill="#18181b" stroke="#3f3f46" strokeWidth="2" />
                
                {/* Slot Server 1 */}
                <rect x="50" y="35" width="100" height="20" rx="2" fill="#27272a" stroke="#ef4444" strokeWidth="1" strokeOpacity="0.5" />
                <circle cx="60" cy="45" r="3" fill="#ef4444" className="animate-pulse" />
                <circle cx="70" cy="45" r="3" fill="#3f3f46" />
                <circle cx="80" cy="45" r="3" fill="#3f3f46" />
                
                {/* Slot Server 2 */}
                <rect x="50" y="65" width="100" height="20" rx="2" fill="#27272a" stroke="#ef4444" strokeWidth="1" strokeOpacity="0.5" />
                <circle cx="60" cy="75" r="3" fill="#ef4444" className="animate-ping opacity-50" />
                
                {/* Slot Server 3 (Empty/Dark) */}
                <rect x="50" y="95" width="100" height="20" rx="2" fill="#09090b" stroke="#3f3f46" strokeWidth="1" />
                
                {/* Slot Server 4 (Active) */}
                <rect x="50" y="125" width="100" height="20" rx="2" fill="#27272a" stroke="#ef4444" strokeWidth="1" strokeOpacity="0.5" />
                <rect x="110" y="132" width="30" height="6" rx="1" fill="#ef4444" opacity="0.8" />

                {/* Kabel/Garis Bawah */}
                <path d="M60 180 L60 200" stroke="#52525b" strokeWidth="2" />
                <path d="M80 180 L80 200" stroke="#52525b" strokeWidth="2" />
                <path d="M140 180 L140 200" stroke="#ef4444" strokeWidth="2" strokeOpacity="0.5" />
              </motion.svg>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
