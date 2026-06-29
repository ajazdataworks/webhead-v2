import Container from "../../common/Container";
import SectionHeading from "../../common/SectionHeading";
import SectionDivider from "../../ui/SectionDivider";
import Section from "../../ui/Section";

import FeatureCard from "./FeatureCard";

const FeatureList = ({
  badge = "OUR FEATURES",
  title = "Designed for",
  highlight = "Enterprise Excellence",
  subtitle = "Delivering scalable, secure and future-ready technology solutions through innovation, expertise and strategic partnerships.",
  features = [],
}) => {
  return (
    <Section background="light">

      <Container>

        {/* Heading */}

        <SectionHeading
          badge={badge}
          title={title}
          highlight={highlight}
          subtitle={subtitle}
        />

        <SectionDivider
          width="sm"
          icon
          className="py-8"
        />

        {/* Features */}

        <div
          className="
            mt-12
            grid
            gap-8
            sm:grid-cols-2
            xl:grid-cols-3
          "
        >
          {features.map((feature) => (
            <FeatureCard
              key={feature.id}
              feature={feature}
            />
          ))}
        </div>

      </Container>

    </Section>
  );
};

export default FeatureList;