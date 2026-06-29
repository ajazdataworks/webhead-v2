import PageHero from "../components/common/pageHero";

import {
  SolutionsOverview,
  SolutionsGrid,
  WhyChooseSolutions,
  EnterpriseBenefits,
} from "../components/solutions";

import CTA from "../components/cta";

const Solutions = () => {
  return (
    <>
      {/* Hero */}

      <PageHero
        badge="ENTERPRISE SOLUTIONS"
        title="Technology That"
        highlight="Drives Business Growth"
        description="Helping organizations across India and the GCC transform through Artificial Intelligence, Enterprise Software, Cloud Computing, Cybersecurity, Workforce Solutions and Strategic Consulting."
      />

      {/* Overview */}

      <SolutionsOverview />

      {/* Services */}

      <SolutionsGrid />

      {/* Why Choose Webhead */}

      <WhyChooseSolutions />

      {/* Enterprise Benefits */}

      <EnterpriseBenefits />

      {/* CTA */}

      <CTA />
    </>
  );
};

export default Solutions;