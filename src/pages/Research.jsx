import ResearchHero from "../components/research/ResearchHero";
import ResearchAreas from "../components/research/ResearchAreas";
import InnovationLabs from "../components/research/InnovationLabs";
import Methodology from "../components/research/Methodology";
import ResearchPrograms from "../components/research/ResearchPrograms";
import Collaboration from "../components/research/Collaboration";
import Publications from "../components/research/Publications";
import ResearchStats from "../components/research/ResearchStats";
import ResearchCTA from "../components/research/ResearchCTA";

const Research = () => {
  return (
    <>
      <ResearchHero />
      <ResearchAreas />
      <InnovationLabs />
      <Methodology />
      <ResearchPrograms />
      <Collaboration />
      <Publications />
      <ResearchStats />
      <ResearchCTA />
    </>
  );
};

export default Research;