"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, ArrowRight, LogIn, ShieldAlert } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// --- CONFIG MENU (EDIT DISINI AJA) ---
const NAV_LINKS = [
  { name: 'Products', href: '#products' }, // Nanti kasih id="products" di section Carousel
  { name: 'Stack', href: '#stack' },       // Nanti kasih id="stack" di section TrustedBy
  { name: 'Docs', href: '/docs' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  // Kunci Scroll Body
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  // --- CONFIG ANIMASI ---
  const menuVars = {
    initial: { scaleY: 0 },
    animate: { 
      scaleY: 1,
      transition: { duration: 0.5, ease: [0.12, 0, 0.39, 0] }
    },
    exit: { 
      scaleY: 0,
      transition: { delay: 0.2, duration: 0.5, ease: [0.22, 1, 0.36, 1] }
    }
  };

  const containerVars = {
    initial: { transition: { staggerChildren: 0.09, staggerDirection: -1 } },
    open: { transition: { delayChildren: 0.3, staggerChildren: 0.09, staggerDirection: 1 } }
  };

  const mobileLinkVars = {
    initial: { y: "30vh", opacity: 0 },
    open: { y: 0, opacity: 1, transition: { ease: [0, 0.55, 0.45, 1], duration: 0.7 } }
  };

  return (
    <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-[#050505]/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* LOGO */}
          <Link href="/" className="flex items-center gap-2 z-50 group" onClick={() => setIsOpen(false)}>
            <div className="p-1.5 bg-red-900/20 border border-red-500/20 rounded-md group-hover:bg-red-500/20 transition-colors">
              <ShieldAlert size={18} className="text-red-500" />
            </div>
            <span className="font-bold text-lg tracking-tight text-white group-hover:text-red-100 transition-colors">
              TrenchCloud
            </span>
          </Link>

          {/* DESKTOP MENU (Ambil dari NAV_LINKS) */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
            {NAV_LINKS.map((item) => (
              <Link key={item.name} href={item.href} className="hover:text-red-500 transition-colors">
                {item.name}
              </Link>
            ))}
          </div>

          {/* BUTTONS DESKTOP */}
          <div className="hidden md:flex items-center gap-4">
            <Link href="/login" className="text-sm font-medium text-zinc-400 hover:text-white transition-colors">
              Sign In
            </Link>
            <Link href="/deploy" className="bg-red-700 border border-red-600 text-white text-sm font-bold px-4 py-2 rounded-md hover:bg-red-600 transition-all shadow-[0_0_15px_rgba(220,38,38,0.4)]">
              Deploy Unit
            </Link>
          </div>

          {/* HAMBURGER BUTTON */}
          <div className="md:hidden flex items-center z-50">
            <button 
              onClick={() => setIsOpen(!isOpen)} 
              className="text-zinc-400 hover:text-red-500 p-2 focus:outline-none transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* --- MOBILE MENU OVERLAY --- */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={menuVars}
            initial="initial"
            animate="animate"
            exit="exit"
            className="fixed left-0 top-0 w-full h-screen bg-[#050505] origin-top flex flex-col px-6 pt-24 z-40 overflow-y-auto border-b border-red-900/20"
          >
            <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none" />

            <motion.div 
              variants={containerVars}
              initial="initial"
              animate="open"
              exit="initial"
              className="flex flex-col relative z-10" 
            >
              
              {/* LINK CONTAINER (Ambil dari NAV_LINKS juga) */}
              <div className="flex flex-col">
                {NAV_LINKS.map((link, i) => (
                  <div key={i} className="overflow-hidden border-b border-white/5">
                    <motion.div variants={mobileLinkVars}>
                      <Link 
                        href={link.href} 
                        onClick={() => setIsOpen(false)}
                        className="text-2xl font-bold text-zinc-400 hover:text-red-500 hover:translate-x-2 transition-all block py-5" 
                      >
                        {link.name}
                      </Link>
                    </motion.div>
                  </div>
                ))}
              </div>

              {/* BUTTON CONTAINER MOBILE */}
              <div className="mt-8 space-y-4">
                <div className="overflow-hidden">
                  <motion.div variants={mobileLinkVars}>
                     <Link 
                      href="/login" 
                      onClick={() => setIsOpen(false)} 
                      className="flex items-center justify-center gap-3 w-full py-4 bg-zinc-900/50 border border-zinc-800 text-white font-medium rounded-xl active:scale-95 transition-all hover:border-red-900/50 hover:text-red-400"
                    >
                      <LogIn size={20} className="text-zinc-500" />
                      Sign In to Console
                    </Link>
                  </motion.div>
                </div>
                
                <div className="overflow-hidden">
                  <motion.div variants={mobileLinkVars}>
                    <Link 
                      href="/deploy" 
                      onClick={() => setIsOpen(false)} 
                      className="flex items-center justify-center gap-3 w-full py-4 bg-red-700 text-white font-bold text-lg rounded-xl active:scale-95 transition-all shadow-[0_0_20px_rgba(220,38,38,0.3)] hover:bg-red-600"
                    >
                      Initialize Deployment <ArrowRight size={20} />
                    </Link>
                  </motion.div>
                </div>
              </div>

              {/* FOOTER MOBILE */}
              <motion.div variants={mobileLinkVars} className="mt-8 text-center text-zinc-600 text-xs pb-8 font-mono">
                SECURE CONNECTION ESTABLISHED <br/> v2.0.4
              </motion.div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
