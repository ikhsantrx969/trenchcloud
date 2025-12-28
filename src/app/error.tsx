'use client'; // WAJIB

import { useEffect } from 'react';
import { AlertTriangle, RefreshCcw } from 'lucide-react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  
  useEffect(() => {
    // Log error ke console (atau Sentry kalo punya)
    console.error(error);
  }, [error]);

  return (
    <div className="h-screen w-full flex flex-col items-center justify-center bg-[#050505] text-center px-4 relative overflow-hidden border-[20px] border-red-900/10">
      
      {/* Background System */}
      <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none" />
      
      {/* Red Alert Light */}
      <div className="absolute inset-0 bg-red-600/5 mix-blend-overlay animate-pulse pointer-events-none" />

      {/* ICON */}
      <div className="p-4 bg-red-900/20 rounded-full border border-red-500/20 mb-6 shadow-[0_0_30px_rgba(220,38,38,0.2)]">
        <AlertTriangle size={48} className="text-red-500" />
      </div>

      {/* HEADLINE */}
      <h2 className="text-3xl md:text-4xl font-black text-white mb-2 uppercase tracking-wide">
        System Critical
      </h2>
      
      <p className="text-red-400/80 font-mono text-sm mb-8 max-w-md border border-red-900/30 bg-red-950/20 p-4 rounded-md">
        ERROR_TRACE: {error.message || "Unknown protocol breach detected."}
      </p>

      {/* ACTION BUTTONS */}
      <div className="flex gap-4">
        {/* Tombol Reload System (Reset) */}
        <button
          onClick={() => reset()}
          className="flex items-center gap-2 px-6 py-3 bg-red-700 text-white font-bold rounded-md hover:bg-red-600 transition-all shadow-[0_0_20px_rgba(220,38,38,0.4)] active:scale-95"
        >
          <RefreshCcw size={18} />
          REBOOT SYSTEM
        </button>
      </div>

      <div className="absolute bottom-8 text-[10px] text-zinc-700 font-mono">
        STATUS: CONTAINMENT_BREACH // AUTO_LOCKDOWN_INITIATED
      </div>

    </div>
  );
}
