import Hero from "@/components/Hero";
import ServicePillars from "@/components/ServicePillars";
import ServiceMap from "@/components/ServiceMap";
import SkillsGrid from "@/components/SkillsGrid";
import PortfolioTeaser from "@/components/PortfolioTeaser";
import WhyChooseMe from "@/components/WhyChooseMe";
import Testimonials from "@/components/Testimonials";
import CTABanner from "@/components/CTABanner";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicePillars />
      <ServiceMap />
      <SkillsGrid />
      <PortfolioTeaser />
      <WhyChooseMe />
      <Testimonials />
      <CTABanner />
    </>
  );
}
