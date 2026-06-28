import Container from "../common/Container";
import HeroContent from "./HeroContent";
import HeroIllustration from "./HeroIllustration";

import SectionBackground from "../ui/SectionBackground";
import FloatingGlow from "../ui/FloatingGlow";
import SectionPattern from "../ui/SectionPattern";

const Hero = () => {
  return (
    <SectionBackground>
      <section
        className="
          relative
          overflow-hidden
          bg-linear-to-br
          from-slate-50
          via-blue-50/50
          to-white
        "
      >
        {/* Background Pattern */}

        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
        >
          <SectionPattern />
        </div>

        {/* Blue Glow */}

        <FloatingGlow
          color="blue"
          size="xl"
          position="-left-44 top-16"
        />

        {/* Gold Glow */}

        <FloatingGlow
          color="gold"
          size="lg"
          position="-right-20 bottom-0"
        />

        {/* Center Glow */}

        <FloatingGlow
          color="blue"
          size="md"
          position="left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        />

        {/* Decorative Elements */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-24 right-24 h-3 w-3 rounded-full bg-blue-400/40"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-32 left-20 h-4 w-4 rounded-full bg-[#C8A44D]/40"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/3 left-1/4 h-2 w-2 rounded-full bg-blue-300/40"
        />

        <Container className="relative max-w-375">
          <div
            className="
              relative
              z-10
              grid
              min-h-[92vh]
              grid-cols-1
              items-center
              gap-20
              pt-10
              pb-20
              lg:grid-cols-[1.15fr_0.85fr]
              lg:pt-8
              lg:pb-24
            "
          >
            {/* Left Content */}

            <HeroContent />

            {/* Right Illustration */}

            <HeroIllustration />
          </div>
        </Container>
      </section>
    </SectionBackground>
  );
};

export default Hero;