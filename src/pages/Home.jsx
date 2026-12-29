import Hero from "../components/hero/Hero";
import Services from "../components/services/Services";
import { Testimonials } from "../components/testimonials";
import CTA from "../components/cta";
import SeoHead from "../components/common/SeoHead";

const Home = () => {
  return (
    <div className="mt-0 bg-[#EFE9E1] pt-0">
      <SeoHead
        title="Webhead Technologies | Applied AI, Research & Enterprise"
        description="Pioneering applied AI, deep learning research, peer-reviewed publications, and enterprise cloud solutions—powering universities and enterprises worldwide."
        path="/"
      />
      <Hero />
      <Services />
      <Testimonials />
      <CTA />
    </div>
  );
};

export default Home;