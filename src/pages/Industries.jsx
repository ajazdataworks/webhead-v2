import IndustriesHero from "../components/industries/IndustriesHero";
import IndustryGrid from "../components/industries/IndustryGrid";
import WhyIndustries from "../components/industries/WhyIndustries";
import TechnologyStack from "../components/industries/TechnologyStack";
import TransformationTimeline from "../components/industries/TransformationTimeline";
import IndustryStats from "../components/industries/IndustryStats";
import IndustriesCTA from "../components/industries/IndustriesCTA";

const Industries = () => {
  return (
    <main className="bg-white overflow-hidden">

      <IndustriesHero />

      <IndustryGrid />

      <WhyIndustries />

      <TechnologyStack />

      <TransformationTimeline />

      <IndustryStats />

      <IndustriesCTA />

    </main>
  );
};

export default Industries;