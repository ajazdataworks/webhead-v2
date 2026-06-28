import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";

import SectionBackground from "../ui/SectionBackground";
import SectionDivider from "../ui/SectionDivider";

import IndustryCategory from "./IndustryCategory";
import industriesData from "./industriesData";

const Industries = () => {
  return (
    <SectionBackground
      className="
        bg-linear-to-br
        from-white
        via-slate-50
        to-blue-50/20
        py-24
      "
    >
      <Container>

        {/* Heading */}

        <SectionHeading
          badge="INDUSTRY EXPERTISE"
          title="Transforming Industries"
          highlight="Through Innovation"
          subtitle="From healthcare and education to enterprise, hospitality and engineering, Webhead Technologies delivers intelligent technology solutions, workforce solutions and strategic consulting that help organizations innovate, grow and lead with confidence across India and the GCC region."
        />

        {/* Divider */}

        <SectionDivider
          icon
          width="sm"
          className="py-8"
        />

        {/* Introduction */}

        <div className="mx-auto max-w-4xl text-center">

          <p className="text-lg leading-8 text-slate-600">

            Every industry has unique operational challenges.
            Our multidisciplinary team combines technology,
            workforce expertise and strategic consulting to
            deliver practical, scalable and future-ready
            solutions tailored to your sector.

          </p>

        </div>

        {/* Industries */}

        <div
          className="
            mt-16
            grid
            grid-cols-1
            gap-8
            lg:grid-cols-3
          "
        >

          {industriesData.map((category) => (

            <IndustryCategory
              key={category.id}
              category={category}
            />

          ))}

        </div>

      </Container>
    </SectionBackground>
  );
};

export default Industries;