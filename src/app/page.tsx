import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import WhatWeOffer from "@/components/WhatWeOffer";
import ImpactSection from "@/components/ImpactSection";
import FeaturesSection from "@/components/FeaturesSection";
import StepsSection from "@/components/StepsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[var(--background)] selection:bg-[#00D28F]/30 transition-colors duration-300">
      <Navbar />
      
      <Hero />
      
      <WhatWeOffer />

      <ImpactSection />

      <FeaturesSection />

      <StepsSection />

      <ContactSection />

      <Footer />
    </main>
  );
}
