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

   <h1
  style={{
    color: "red",
    fontSize: "80px",
    fontWeight: "900",
    border: "5px solid yellow",
    padding: "20px",
  }}
>
  HERO CONTENT TEST
</h1>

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