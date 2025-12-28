import Link from 'next/link';
import { ShieldAlert, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center min-h-[80vh] text-center px-4 relative overflow-hidden">
      
      {/* Background System Local */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[20rem] h-[20rem] bg-red-900/20 rounded-full blur-[80px] pointer-events-none" />

      {/* ICON */}
      <div className="relative mb-6">
        <ShieldAlert size={80} className="text-zinc-800" />
        <ShieldAlert size={80} className="text-red-600 absolute top-0 left-0 animate-pulse opacity-50" />
      </div>

      <h1 className="text-8xl font-black text-transparent bg-clip-text bg-gradient-to-b from-red-600 to-black tracking-tighter mb-2 font-mono">
        404
      </h1>

      <h2 className="text-xl font-bold text-white mb-4 uppercase tracking-widest">
        Signal Lost
      </h2>
      
      <p className="text-zinc-500 max-w-md mb-8 font-mono text-sm">
        The coordinates you are trying to access do not exist in our sector.
      </p>

      <Link 
        href="/"
        className="flex items-center gap-2 px-6 py-3 bg-white text-black font-bold rounded-full hover:bg-zinc-200 transition-all"
      >
        <ArrowLeft size={18} />
        RETURN TO BASE
      </Link>
    </div>
  );
}
