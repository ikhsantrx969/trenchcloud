import Hero from "@/components/home/Hero";
import TrustedBy from "@/components/home/TrustedBy";
import CTA from "@/components/home/CTA"; // <--- Import

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <TrustedBy />
      <CTA /> {/* <--- Pasang Disini */}
    </main>
  );
}
