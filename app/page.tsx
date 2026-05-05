import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutSection from "./components/AboutSection";
import ServicesSection from "./components/ServicesSection";
import WhyChooseSection from "./components/WhyChooseSection";
import LoanCalculatorSection from "./components/LoanCalculatorSection";
import HowItWorksSection from "./components/HowItWorksSection";
import TestimonialsSection from "./components/TestimonialsSection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <main className="flex-1">
        <Navbar />
        <Hero />
        <AboutSection />
        <ServicesSection />
        <WhyChooseSection />
        <LoanCalculatorSection />
        <HowItWorksSection />
        <TestimonialsSection />
      </main>
      <Footer />
    </>
  );
}
