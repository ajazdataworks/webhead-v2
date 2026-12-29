import Hero from "../components/hero/Hero";
import Services from "../components/services/Services";
import { Process } from "../components/process";
import { Testimonials } from "../components/testimonials";
import CTA from "../components/cta";
import SeoHead from "../components/common/SeoHead";

// Inside Home return (...):
<SeoHead
  title="Webhead Technologies | AI Research, Publications & Training"
  description="Trusted India & Gulf Partner for PhD/Master's AI research, IEEE/Scopus/SCI journal publications, certified IT training programs & enterprise software."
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