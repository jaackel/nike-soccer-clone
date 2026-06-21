import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import RepYourTeam from "@/components/RepYourTeam";
import FeaturesSection from "@/components/FeaturesSection";
import Footer from "@/components/Footer";

/**
 * Nike Soccer Clone - Home Page
 * 
 * Design Philosophy: Elegância Sofisticada com Movimento
 * - Dark sophisticated background (almost black)
 * - Neon green accents for energy and focus
 * - Refined typography with Sora (display) and Inter (body)
 * - Smooth animations revealing content as user scrolls
 * - Premium, aspirational aesthetic
 */
export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      <Header />
      <HeroSection />
      <RepYourTeam />
      <FeaturesSection />
      <Footer />
    </div>
  );
}
