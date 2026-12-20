import PageHero from "../components/common/pageHero/PageHero";

import {
  SolutionsOverview,
  SolutionsGrid,
  EnterpriseBenefits,
} from "../components/solutions";

import CTA from "../components/cta";

const Solutions = () => {
  return (
    <div className="mt-0 pt-0">
      <PageHero
        badge="ENTERPRISE SOLUTIONS"
        title="Technology That"
        highlight="Drives Business Growth"
        description="Helping organizations across India and the GCC transform through Artificial Intelligence, Enterprise Software, Cloud Computing, Cybersecurity, Workforce Solutions and Strategic Consulting."
        image="/portraits/Robot.jpg"
        imageAlt="Robotics and enterprise AI systems at Webhead Technologies"
      />

      <SolutionsOverview />

      <SolutionsGrid />

      <EnterpriseBenefits />

      <CTA />
    </div>
  );
};

export default Solutions;