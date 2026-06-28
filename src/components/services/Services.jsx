import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";

import SectionBackground from "../ui/SectionBackground";
import SectionDivider from "../ui/SectionDivider";

import ServiceCard from "./ServiceCard";
import servicesData from "./servicesData";

const Services = () => {
  return (
    <SectionBackground
      pattern
      blueGlow
      goldGlow
      className="
        bg-linear-to-b
        from-white
        via-slate-50
        to-white
        py-24
        lg:py-28
      "
    >
      <Container>

        {/* Section Heading */}

        <SectionHeading
          badge="OUR SERVICES"
          title="Comprehensive Technology & Workforce"
          highlight="Solutions for Modern Organizations"
          subtitle="Webhead Technologies empowers organizations across India and the GCC region through enterprise technology, intelligent workforce solutions, professional education, research, and strategic consulting."
        />

        {/* Premium Divider */}

        <SectionDivider
          width="sm"
          icon
          className="py-10"
        />

        {/* Services Grid */}

        <div
          className="
            mt-12
            grid
            grid-cols-1
            gap-8
            sm:grid-cols-2
            lg:grid-cols-3
            xl:grid-cols-4
            2xl:gap-10
          "
        >
          {servicesData.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
            />
          ))}
        </div>

      </Container>
    </SectionBackground>
  );
};

export default Services;