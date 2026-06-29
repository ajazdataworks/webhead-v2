import Container from "../../common/Container";
import SectionHeading from "../../common/SectionHeading";
import SectionDivider from "../../ui/SectionDivider";

import StatCard from "./StatCard";
import statsData from "./statsData";

const PageStats = ({
  badge = "OUR IMPACT",
  title = "Driving Measurable",
  highlight = "Business Success",
  subtitle = "Our commitment to innovation, enterprise technology and workforce excellence continues to create meaningful value for organizations across India and the GCC region.",
}) => {
  return (
    <section
      className="
        py-20
        bg-linear-to-br
        from-slate-50
        via-white
        to-blue-50/30
      "
    >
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

        {/* Statistics */}

        <div
          className="
            mt-12
            grid
            gap-8
            sm:grid-cols-2
            xl:grid-cols-4
          "
        >
          {statsData.map((stat) => (
            <StatCard
              key={stat.id}
              stat={stat}
            />
          ))}
        </div>

      </Container>
    </section>
  );
};

export default PageStats;