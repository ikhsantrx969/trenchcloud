import { 
  Ghost,          // Stealth Tunneling
  ScanSearch,     // Omni-Scavenger
  GlobeLock,      // WARP Proxy
  DatabaseZap,    // Turso DB
  MonitorCheck,   // Fleet Monitor
  HeartPulse,     // Auto-Heal
  Cpu             // Dekorasi
} from 'lucide-react';

const modules = [
  {
    id: "MOD-01",
    title: "Stealth Tunneling",
    desc: "Cloudflare masquerading protocol. Traffic terlihat seperti user browsing biasa. Anti-blokir.",
    icon: <Ghost size={24} />,
  },
  {
    id: "MOD-02",
    title: "Omni-Scavenger",
    desc: "Automated Token Hunter. Bot lu bakal nyari celah resource dan exploit secara pasif.",
    icon: <ScanSearch size={24} />,
  },
  {
    id: "MOD-03",
    title: "WARP Proxy Chain",
    desc: "IP Rotation setiap 30 detik. Lokasi server lu ga bakal bisa dilacak interpol.",
    icon: <GlobeLock size={24} />,
  },
  {
    id: "MOD-04",
    title: "Turso DB Storage",
    desc: "Persistent Edge Database. Data bot kesimpen di edge location terdekat. Latency 0ms.",
    icon: <DatabaseZap size={24} />,
  },
  {
    id: "MOD-05",
    title: "Fleet C2 Monitor",
    desc: "Command & Control Dashboard. Pantau 1000 bot sekaligus dari satu layar komando.",
    icon: <MonitorCheck size={24} />,
  },
  {
    id: "MOD-06",
    title: "Auto-Heal System",
    desc: "Anti-Crash Daemon. Kalo bot lu error/hang, sistem bakal restart otomatis dalam 0.5s.",
    icon: <HeartPulse size={24} />,
  },
];

export default function Modules() {
  return (
    <section id="features" className="relative py-24 px-4 bg-[#050505]">
      
      {/* Header Section */}
      <div className="max-w-6xl mx-auto mb-16">
        <div className="flex items-center gap-2 mb-4 text-red-500 font-mono text-sm tracking-widest">
          <Cpu size={16} className="animate-pulse" />
          <span>SYSTEM_MODULES_LOADED</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
          Core <span className="text-zinc-500">Architecture</span>
        </h2>
        <p className="text-zinc-400 max-w-2xl text-lg">
          Modular subsystem designed for high-risk digital operations. 
          Fully automated, completely invisible.
        </p>
      </div>

      {/* Grid Container */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {modules.map((mod, i) => (
          <div 
            key={i}
            className="group relative p-8 bg-zinc-900/10 border border-white/5 hover:bg-zinc-900/30 hover:border-red-500/30 transition-all duration-300 rounded-sm overflow-hidden"
          >
            {/* Dekorasi Sudut Techy (Biar kayak UI Sci-Fi) */}
            <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-white/5 to-transparent -mr-8 -mt-8 group-hover:from-red-500/10 transition-all"></div>
            
            {/* Nomor Seri Module (Keren-kerenan doang) */}
            <div className="absolute top-4 right-4 text-[10px] font-mono text-zinc-700 group-hover:text-red-500/50 transition-colors">
              {mod.id}
            </div>

            {/* Icon dengan Glow Effect pas Hover */}
            <div className="mb-6 inline-flex p-3 rounded-lg bg-white/5 border border-white/5 text-zinc-400 group-hover:text-red-500 group-hover:border-red-500/20 group-hover:shadow-[0_0_15px_rgba(220,38,38,0.2)] transition-all">
              {mod.icon}
            </div>

            {/* Title & Desc */}
            <h3 className="text-xl font-bold text-white mb-3 font-mono group-hover:text-red-100 transition-colors">
              {mod.title}
            </h3>
            <p className="text-zinc-500 text-sm leading-relaxed group-hover:text-zinc-400 transition-colors">
              {mod.desc}
            </p>

            {/* Garis Loading Bawah (Animasi pas hover) */}
            <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-red-600 group-hover:w-full transition-all duration-500 ease-out"></div>
          </div>
        ))}
      </div>

    </section>
  );
}
