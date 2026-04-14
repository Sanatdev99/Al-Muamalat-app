import HeroSection from "../components/sections/home/HeroSection";
import Services from "../components/sections/home/Services";
import ExpertTeam from "../components/sections/home/ExpertTeam";
import Partners from "../components/sections/home/Partners";
import MediaShowcase from "../components/sections/home/MediaShowCase";
import FAQ from "../components/sections/home/FAQ";
import Consultation from "../components/sections/home/Consultation";
import Footer from "../components/layout/Footer";

const HomePage = () => {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <Services />
      <ExpertTeam />
      <Partners />
      <MediaShowcase />
      <FAQ />
      <Consultation />
      <Footer />
    </main>
  );
};

export default HomePage;
