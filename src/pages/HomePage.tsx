import HeroSection from "../components/HeroSection"
import Services from "../components/Services";
import ExpertTeam from "../components/ExpertTeam";
import Partners from "../components/Partners";
import MediaShowcase from "../components/MediaShowCase";
import FAQ from "../components/FAQ";
import Consultation from "../components/Consultation";
import Footer from "../components/Footer";

const HomePage = () => {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <Services />
	  <ExpertTeam />
	  <Partners />
	  <MediaShowcase/>
	  <FAQ />
	  <Consultation />
	  <Footer />
    </main>
  );
};

export default HomePage;