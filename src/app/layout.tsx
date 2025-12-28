import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

// IMPORT KOMPONEN
import Navbar from "@/components/layout/Navbar"; 
import Footer from "@/components/layout/Footer"; 

export const metadata: Metadata = {
  title: {
    template: '%s | TrenchCloud', 
    default: 'TrenchCloud - Elite Bot Infrastructure',
  },
  description: "Deploy WhatsApp, Telegram, and Discord bots in seconds.",
  icons: {
    icon: '/icon', 
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#050505",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="antialiased bg-[#050505] min-h-screen relative selection:bg-red-500/30 text-white overflow-x-hidden">
        
        {/* --- BACKGROUND SYSTEM --- */}
        <div className="fixed inset-0 z-[-1] pointer-events-none">
          <div className="absolute top-[-10%] left-[50%] -translate-x-1/2 w-[40rem] h-[40rem] bg-red-900/40 rounded-full blur-[100px] mix-blend-screen opacity-60" />
          <div className="absolute inset-0 bg-grid-pattern opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/80 to-transparent" />
        </div>

        {/* --- STRUKTUR UTAMA (JANGAN DIUBAH URUTANNYA) --- */}
        <Navbar />
        
        <main className="pt-16 relative z-10 min-h-screen flex flex-col"> 
          {children}
        </main>

        <Footer />
        
      </body>
    </html>
  );
}
