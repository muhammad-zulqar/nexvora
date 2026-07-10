import Hero from "../components/Hero";
import Services from "../components/Services";
import Portfolio from "../components/Portfolio";
import Stats from "../components/Stats";
import Testimonials from "../components/Testimonials";
import WhyChooseUs from "../components/WhyChooseUs";
import Pricing from "../components/Pricing";
import FAQ from "../components/FAQ";
import TrustSignals from "../components/TrustSignals";

const Home = () => {
  return (
    <>
      <Hero />
      <Stats />
      <TrustSignals />
      <Services />
      <WhyChooseUs />
      <Portfolio />
      <Pricing />
      <FAQ />
      <Testimonials />
    </>
  );
};

export default Home;
