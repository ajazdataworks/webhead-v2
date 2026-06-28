import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";

import SectionBackground from "../ui/SectionBackground";
import SectionDivider from "../ui/SectionDivider";

import WhyUsCard from "./WhyUsCard";
import whyUsData from "./whyUsData";

const WhyUs = () => {
  return (
    <SectionBackground
      pattern
      blueGlow
      goldGlow
      className="
        bg-linear-to-br
        from-slate-50
        via-white
        to-blue-50/30
        py-24
        lg:py-28
      "
    >
      <Container>

        {/* Section Heading */}

        <SectionHeading
          badge="YOUR STRATEGIC TECHNOLOGY PARTNER"
          title="Why Leading Organizations"
          highlight="Partner with Webhead"
          subtitle="We empower organizations through enterprise technology, intelligent workforce solutions, research-driven innovation and strategic consulting—helping organizations across India and the GCC region accelerate growth with confidence."
        />

        {/* Premium Divider */}

        <SectionDivider
          width="sm"
          icon
          className="py-10"
        />

        {/* Introduction */}

        <div
          className="
            mx-auto
            max-w-4xl
            text-center
          "
        >
          <p
            className="
              text-lg
              leading-8
              text-slate-600
            "
          >
            We don't just deliver technology—we build long-term strategic
            partnerships that combine innovation, skilled talent, business
            strategy and continuous support to help organizations achieve
            measurable, sustainable success.
          </p>
        </div>

        {/* Why Us Grid */}

        <div
          className="
            mt-20
            grid
            grid-cols-1
            gap-8
            md:grid-cols-2
            xl:grid-cols-3
            2xl:gap-10
          "
        >
          {whyUsData.map((item) => (
            <WhyUsCard
              key={item.id}
              item={item}
            />
          ))}
        </div>

      </Container>
    </SectionBackground>
  );
};

export default WhyUs;