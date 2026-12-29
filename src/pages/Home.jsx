import Hero from "../components/hero/Hero";
import Services from "../components/services/Services";
import { Process } from "../components/process";
import { Testimonials } from "../components/testimonials";
import CTA from "../components/cta";
import SeoHead from "../components/common/SeoHead";

// Inside Home return (...):
<SeoHead
  title="Webhead Technologies | Applied AI, Research & Enterprise"
  description="Pioneering applied AI, deep learning research, peer-reviewed publications, and enterprise cloud solutions—powering universities and enterprises worldwide."
  path="/"
/>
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