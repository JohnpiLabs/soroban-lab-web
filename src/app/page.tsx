import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { CommunitySection } from "@/components/sections/CommunitySection";
import { FeaturedContractsSection } from "@/components/sections/FeaturedContractsSection";
import { FeaturesSection } from "@/components/sections/FeaturesSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { WhySection } from "@/components/sections/WhySection";

export default function Home() {
  return (
    <div className="min-h-screen overflow-hidden bg-slate-950 text-white">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.22),transparent_34%),radial-gradient(circle_at_80%_20%,rgba(56,189,248,0.14),transparent_28%)]" />
      <Navbar />
      <main className="relative">
        <HeroSection />
        <FeaturesSection />
        <WhySection />
        <FeaturedContractsSection />
        <CommunitySection />
      </main>
      <Footer />
    </div>
  );
}
