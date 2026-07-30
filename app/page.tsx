import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import BackedBy from "./components/BackedBy";
import BentoGrid from "@/components/sections/BentoGrid";
import WhyAspirantAdda from "@/components/sections/WhyAspirantAdda";
import PhoneFanSection from "@/components/sections/PhoneFanSection";
import { ExpertMasterclassesSection } from "@/components/sections/ExpertMasterclassesSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { Footer } from "@/components/layouts/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[var(--purple-deep)] font-body">
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="glow-orb animate-glow-pulse" style={{ width: 600, height: 600, background: 'radial-gradient(circle, rgba(124,58,237,0.25) 0%, transparent 70%)', top: '-10%', left: '-10%' }} />
        <div className="glow-orb animate-glow-pulse" style={{ width: 500, height: 500, background: 'radial-gradient(circle, rgba(109,40,217,0.2) 0%, transparent 70%)', bottom: '20%', right: '-5%', animationDelay: '1.5s' }} />
        <div className="glow-orb" style={{ width: 400, height: 400, background: 'radial-gradient(circle, rgba(91,33,182,0.15) 0%, transparent 70%)', top: '50%', left: '40%' }} />
      </div>

      <div className="relative z-10">
        <Navbar />
        <HeroSection />
        <BackedBy />
        <section className="relative z-10 bg-white">
          <BentoGrid />
          <PhoneFanSection />
        </section>
        <ExpertMasterclassesSection />
        <section className="relative z-10 bg-white">
          <TestimonialsSection />
          <WhyAspirantAdda />
        </section>
        <Footer />
      </div>
    </main>
  );
}

