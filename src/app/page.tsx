import CTA1 from "@/components/landing/cta/cta-1";
import CTA2 from "@/components/landing/cta/cta-2";
import DirectionSection from "@/components/landing/direction/direction-section";
import FAQSection from "@/components/landing/faq/faq-section";
import Features from "@/components/landing/features/features";
import Hero from "@/components/landing/hero/hero";
import Navbar from "@/components/landing/hero/navbar";
import Roadmap from "@/components/landing/roadmap/roadmap";
import Team from "@/components/landing/team/team";
import USPSection from "@/components/landing/usp/usp-section";

export default function Home() {
  return (
    <>
      <Navbar/>
      <Hero/>
      <Features/>
      <CTA1/>
      <USPSection/>
      <DirectionSection/>
      <FAQSection/>
      <Roadmap/>
      <Team/>
      <CTA2/>
    </>
  );
}
