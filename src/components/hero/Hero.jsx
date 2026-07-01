import Container from "../common/Container";

import HeroBackground from "./HeroBackground";
import HeroContent from "./HeroContent";
import HeroGlobe from "./HeroGlobe";
import HeroStats from "./HeroStats";
import TrustBar from "./TrustBar";
import ScrollIndicator from "./ScrollIndicator";

const Hero = () => {
  return (
    <section
      className="
        relative
        overflow-hidden
        bg-white
      "
    >
      {/* Background */}

      <HeroBackground />

      <Container className="relative z-20 max-w-[1500px]">

        {/* Hero Area */}

        <div
          className="
            grid
            min-h-[92vh]
            items-center
            gap-10

            pt-28
            pb-12

            lg:grid-cols-[0.95fr_1.05fr]
          "
        >

          {/* Left */}

          <div className="lg:-mt-8">
            <HeroContent />
          </div>

          {/* Right */}

          <div className="flex justify-center lg:justify-end">
            <HeroGlobe />
          </div>

        </div>

        {/* Statistics */}

        <div className="-mt-8">
          <HeroStats />
        </div>

        {/* Expertise */}

        <div className="mt-8 pb-20">
          <TrustBar />
        </div>

      </Container>

      {/* Scroll */}

     {/*<ScrollIndicator />*/} 

    </section>
  );
};

export default Hero;