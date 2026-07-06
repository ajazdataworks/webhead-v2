import Hero from "../components/hero/Hero";
import Services from "../components/services/Services";
import WhyUs from "../components/why-us/WhyUs";
import IndustriesHero from "../components/industries/IndustriesHero";
import Advantage from "../components/advantage/Advantage";

import { Process } from "../components/process";
import { Testimonials } from "../components/testimonials";
import GlobalPresence from "../components/global-presence";
import CTA from "../components/cta";

const Home = () => {
  return (
    <>
    <div className="pt-25">
      <Hero />
      <Services />
      <WhyUs />
      <IndustriesHero />
      <Advantage />
      <Process />
      <GlobalPresence />
      <Testimonials />
      <CTA />
      </div>
    </>
  );
};

export default Home;