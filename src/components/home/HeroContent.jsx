import SectionHeading from "../common/SectionHeading";
import SectionDivider from "../ui/SectionDivider";

import HeroBadges from "./HeroBadges";
import HeroActions from "./HeroActions";
import TrustBar from "./TrustBar";

const HeroContent = () => {
  return (
    <div
      className="
        relative
        z-10
        w-full
        max-w-3xl
      "
    >
      {/* Hero Heading */}

      <SectionHeading
        badge="AI & Automation • Enterprise Technology • Cloud & Cybersecurity • Skilled Workforce • Professional Education • Research & Consulting"
        title="Empowering Organizations Through"
        highlight="Technology, Talent & Innovation"
        subtitle="Helping organizations across India and the GCC region accelerate growth through enterprise technology, intelligent workforce solutions, professional education, research and strategic consulting."
        align="left"
      />

      {/* Business Highlights */}

      <div className="mt-12">
        <HeroBadges />
      </div>

      {/* Call To Action */}

      <div className="mt-12">
        <HeroActions />
      </div>

      {/* Divider */}

      <SectionDivider
        width="sm"
        icon
        className="py-10 lg:justify-start"
      />

      {/* Trust & Regional Presence */}

      <div className="mt-2">
        <TrustBar />
      </div>
    </div>
  );
};

export default HeroContent;