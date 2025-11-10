import CallToActionSection from "../components/home/CallToActionSection";
import Features from "../components/home/Features";
import FindLabSection from "../components/home/FindLabSection";
import HealthPackagesSection from "../components/home/HealthPackagesSection";
import Hero from "../components/home/Hero";
import HowItWorksSection from "../components/home/HowItWorksSection";
import Stats from "../components/home/Stats";
import TestimonialsSection from "../components/home/TestimonialsSection";
import TestSearchSection from "../components/home/TestSearchSection";
import TestsSection from "../components/home/TestsSection";
import WhyChooseUsSection from "../components/home/WhyChooseUsSection";



export const Home = () => {
  return (
    <main className="flex flex-col">
      <Hero />
      {/* <TestSearchSection /> */}
      <Features />
      <TestsSection />
      {/* <HealthPackagesSection /> */}
      {/* <FindLabSection /> */}
      <HowItWorksSection />
      {/* <WhyChooseUsSection /> */}
      <TestimonialsSection />
      {/* <CallToActionSection /> */}
      <Stats />
    </main>
  );
};