import Hero from "../components/hero/Hero";
import Services from "../components/services/Services";
import { Process } from "../components/process";
import { Testimonials } from "../components/testimonials";
import CTA from "../components/cta";

const Home = () => {
  return (
   <div className="bg-white pt-28">
      <Hero />
      <Services />
      <Testimonials />
      <CTA />
    </div>
  );
};

export default Home;