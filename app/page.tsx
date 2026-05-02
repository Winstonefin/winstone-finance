import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutSection from "./components/AboutSection";
import ServicesSection from "./components/ServicesSection";
import WhyChooseSection from "./components/WhyChooseSection";
import HowItWorksSection from "./components/HowItWorksSection";

export default function Home() {
  return (
    <main className="flex-1">
      <Navbar />
      <Hero />
      <AboutSection />
      <ServicesSection />
      <WhyChooseSection />
      <HowItWorksSection />
    </main>
  );
}
