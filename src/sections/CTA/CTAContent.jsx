import SectionBadge from "../../ui/SectionBadge";
import CTAButtons from "./CTAButtons";

const CTAContent = () => {
  return (
    <div
      className="
        relative
        z-10
        mx-auto
        max-w-4xl
        text-center
      "
    >
      {/* Badge */}

      <SectionBadge
        className="
          border-[#C8A44D]/30
          bg-white/10
          text-[#F4D06F]
        "
      >
        LET'S BUILD THE FUTURE TOGETHER
      </SectionBadge>

      {/* Heading */}

      <h2
        className="
          mt-8
          text-4xl
          font-bold
          leading-tight
          text-white
          md:text-5xl
        "
      >
        Empowering Organizations Through
        <span className="block text-[#F4D06F]">
          Technology, Talent & Innovation
        </span>
      </h2>

      {/* Description */}

      <p
        className="
          mx-auto
          mt-8
          max-w-3xl
          text-lg
          leading-9
          text-blue-100
        "
      >
        Whether you're looking to accelerate digital transformation,
        strengthen your workforce, advance research initiatives or build
        enterprise-grade technology solutions, Webhead Technologies is
        ready to partner with you across India and the GCC region.
      </p>

      {/* Trust Statement */}

      <div
        className="
          mt-8
          inline-flex
          flex-wrap
          items-center
          justify-center
          gap-3
          rounded-full
          border
          border-white/20
          bg-white/10
          px-6
          py-3
          text-sm
          font-medium
          text-blue-100
          backdrop-blur
        "
      >
        Enterprise Technology
        <span className="text-[#F4D06F]">•</span>

        Workforce Solutions
        <span className="text-[#F4D06F]">•</span>

        Research & Innovation
        <span className="text-[#F4D06F]">•</span>

        Strategic Consulting
      </div>

      {/* Buttons */}

      <CTAButtons />

    </div>
  );
};

export default CTAContent;