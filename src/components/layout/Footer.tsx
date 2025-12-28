import Link from 'next/link';
import { ShieldAlert } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#050505] pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* --- GRID 4 KOLOM --- */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-16">
          
          {/* KOLOM 1: BRAND & STATUS */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2 group w-fit">
              <div className="p-1.5 bg-red-900/20 border border-red-500/20 rounded-md group-hover:bg-red-500/20 transition-colors">
                <ShieldAlert size={18} className="text-red-500" />
              </div>
              <span className="font-bold text-lg tracking-tight text-white group-hover:text-red-100 transition-colors">
                TrenchCloud
              </span>
            </Link>
            
            <p className="text-zinc-500 text-sm leading-relaxed max-w-xs">
              Elite infrastructure for stealth operators. Deploy secure tunnels and bot fleets in seconds.
            </p>

            {/* System Status Indicator */}
            <div className="flex items-center gap-2 text-xs font-mono font-medium text-emerald-500 bg-emerald-500/5 border border-emerald-500/20 px-3 py-1.5 rounded-full w-fit">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              ALL SYSTEMS OPERATIONAL
            </div>
          </div>

          {/* KOLOM 2: PRODUCTS */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Products</h3>
            <ul className="space-y-3">
              {['Compute (VPS)', 'Bot Hosting', 'GPU Grid', 'Storage Buckets', 'Load Balancers'].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-sm text-zinc-500 hover:text-red-500 transition-colors font-mono">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* KOLOM 3: RESOURCES */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Resources</h3>
            <ul className="space-y-3">
              {['Documentation', 'API Reference', 'Community Forum', 'Status Page', 'Trench CLI'].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-sm text-zinc-500 hover:text-red-500 transition-colors font-mono">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* KOLOM 4: LEGAL */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Legal</h3>
            <ul className="space-y-3">
              {['Terms of Service', 'Privacy Policy', 'Acceptable Use Policy', 'GDPR Compliance', 'Report Abuse'].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-sm text-zinc-500 hover:text-red-500 transition-colors font-mono">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* --- BOTTOM BAR (Copyright & Socials) --- */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          
          <p className="text-xs text-zinc-600 font-mono">
            &copy; 2025 TrenchCloud Inc. All protocols secured.
          </p>

          {/* Text-based Social Links (Terminal Style) */}
          <div className="flex gap-6">
            {['GITHUB', 'TWITTER', 'DISCORD'].map((social) => (
              <Link 
                key={social} 
                href="#" 
                className="text-xs font-bold text-zinc-600 hover:text-red-500 transition-colors font-mono tracking-widest"
              >
                [{social}]
              </Link>
            ))}
          </div>

        </div>
      </div>
    </footer>
  );
}
