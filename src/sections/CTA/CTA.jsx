import Container from "../../common/Container";

import SectionBackground from "../../ui/SectionBackground";
import SectionDivider from "../../ui/SectionDivider";

import CTAContent from "./CTAContent";

const CTA = () => {
  return (
    <SectionBackground>

      <section
        className="
          relative
          overflow-hidden
          bg-linear-to-br
          from-[#0F172A]
          via-[#1E3A8A]
          to-[#0F172A]
          py-28
        "
      >

        {/* Left Glow */}

        <div
          className="
            absolute
            -left-28
            top-10
            h-105
            w-105
            rounded-full
            bg-blue-400/10
            blur-[170px]
          "
        />

        {/* Right Glow */}

        <div
          className="
            absolute
            -right-24
            bottom-0
            h-105
            w-105
            rounded-full
            bg-[#C8A44D]/15
            blur-[170px]
          "
        />

        {/* Center Glow */}

        <div
          className="
            absolute
            left-1/2
            top-1/2
            h-80
            w-80
            -translate-x-1/2
            -translate-y-1/2
            rounded-full
            bg-white/5
            blur-[120px]
          "
        />

        {/* Decorative Circles */}

        <div className="absolute left-20 top-20 h-3 w-3 rounded-full bg-[#F4D06F]/60" />

        <div className="absolute right-24 bottom-24 h-4 w-4 rounded-full bg-blue-300/60" />

        <div className="absolute right-1/4 top-1/4 h-2 w-2 rounded-full bg-white/40" />

        <Container>

          <SectionDivider />

          <CTAContent />

        </Container>

      </section>

    </SectionBackground>
  );
};

export default CTA;