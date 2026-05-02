import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutSection from "./components/AboutSection";

export default function Home() {
  return (
    <main className="flex-1">
      <Navbar />
      <Hero />
      <AboutSection />
    </main>
  );
}
