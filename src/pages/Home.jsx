
import Hero from "../components/hero/Hero";
import Services from "../components/services/Services";
import WhyUs from "../components/why-us/WhyUs";
import { Process } from "../components/process";
import { Testimonials } from "../components/testimonials";
import CTA from "../components/cta";

const Home = () => {
  return (
    <>
      <div className="pt-25">
        <Hero />
        <Services />
        <WhyUs />
        <Process />
        <Testimonials />
        <CTA />
      </div>
    </>
  );
};

export default Home;
