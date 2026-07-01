import Container from "../common/Container";

import HeroContent from "./HeroContent";
import HeroGlobe from "./HeroGlobe";
import HeroStats from "./HeroStats";
import TrustBar from "./TrustBar";

import HeroBackground from "./HeroBackground";

const Hero = () => {
  return (
    <section
      className="
        relative
        overflow-hidden
        bg-gradient-to-br
        from-slate-50
        via-blue-50/40
        to-white
      "
    >
      {/* Background */}

      <HeroBackground />

      <Container className="relative z-10 max-w-[1500px]">

        {/* Hero */}

        <div
          className="
            grid
            min-h-[88vh]
            grid-cols-1
            items-center
            gap-10

            pt-8
            pb-12

            lg:grid-cols-[1fr_1fr]
            lg:gap-8
            lg:pt-6
            lg:pb-12
          "
        >

          {/* Left */}

          <HeroContent />

          {/* Right */}

          <div
            className="
              flex
              items-center
              justify-center
            "
          >
            <HeroGlobe />
          </div>

        </div>

        {/* Statistics */}

        <div className="mt-2">
          <HeroStats />
        </div>

        {/* Trust Section */}

        <div className="mt-8 pb-20">
          <TrustBar />
        </div>

      </Container>

      {/* Decorative Dots */}

      <div
        className="
          pointer-events-none
          absolute
          top-24
          right-24
          h-3
          w-3
          rounded-full
          bg-blue-400/40
        "
      />

      <div
        className="
          pointer-events-none
          absolute
          bottom-36
          left-20
          h-4
          w-4
          rounded-full
          bg-[#C8A44D]/40
        "
      />

      <div
        className="
          pointer-events-none
          absolute
          top-1/3
          left-1/4
          h-2
          w-2
          rounded-full
          bg-blue-300/40
        "
      />

    </section>
  );
};

export default Hero;