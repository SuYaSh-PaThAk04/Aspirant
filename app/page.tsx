import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import FeaturesSection from "./components/FeaturesSection";
import MapSection from "./components/MapSection";
import CommunitySection from "./components/community/CommunitySection";
import EducatorsBanner from "./components/EducatorsBanner";
import ImpactMetrics from "./components/ImpactMetrics";
import WhyAspirantAdda from "./components/WhyAspirantAdda";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden" style={{ background: 'var(--purple-deep)' }}>
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="glow-orb animate-glow-pulse" style={{ width: 600, height: 600, background: 'radial-gradient(circle, rgba(124,58,237,0.25) 0%, transparent 70%)', top: '-10%', left: '-10%' }} />
        <div className="glow-orb animate-glow-pulse" style={{ width: 500, height: 500, background: 'radial-gradient(circle, rgba(109,40,217,0.2) 0%, transparent 70%)', bottom: '20%', right: '-5%', animationDelay: '1.5s' }} />
        <div className="glow-orb" style={{ width: 400, height: 400, background: 'radial-gradient(circle, rgba(91,33,182,0.15) 0%, transparent 70%)', top: '50%', left: '40%' }} />
      </div>

      <div className="relative z-10">
        <Navbar />
        <HeroSection />
        <FeaturesSection />
        <MapSection />
        <CommunitySection />
        <ImpactMetrics />
        <Footer />
      </div>
    </main>
  );
}