import SeoHead from "../components/common/SeoHead";
import ResearchHero from "../components/research/ResearchHero";
import ResearchAreas from "../components/research/ResearchAreas";
import Methodology from "../components/research/Methodology";
import Publications from "../components/research/Publications";
import ResearchCTA from "../components/research/ResearchCTA";

const researchSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "AI & Deep Learning Research Paper, Thesis & Journal Publication Support",
  provider: {
    "@type": "Organization",
    name: "Webhead Technologies",
    url: "https://webhead.co.in",
  },
  serviceType: [
    "PhD Thesis & Dissertation Research Support",
    "Master's Thesis & Capstone AI Implementation",
    "IEEE, Scopus, SCI & SCIE Journal Publication Assistance",
    "Elsevier & Springer Research Manuscript Preparation",
    "Patent & Copyright Technical Drafting",
  ],
  areaServed: ["India", "GCC", "Global"],
  description:
    "End-to-end Machine Learning and Deep Learning research support across LULC & Remote Sensing, Plant Disease & Agri-AI, Medical Imaging & Brain Tumor Detection, Geoscience, LLMs, and interdisciplinary domains.",
};

const Research = () => {
  return (
    <>
      <SeoHead
        title="AI Research Papers, PhD & Master's Thesis & IEEE/Scopus/SCI Journal Publications | Webhead Technologies"
        description="Expert AI & Deep Learning research paper implementation, PhD & Master's thesis support, and IEEE, Scopus, SCI/SCIE, Springer & Elsevier journal publication assistance across LULC, Agri-AI, Brain Tumor AI, Geoscience & all domains."
        keywords="PhD thesis support, Master's dissertation AI, research paper writing and implementation, IEEE journal publication support, Scopus SCI Q1 Q2 paper assistance, Springer Elsevier manuscript formatting, deep learning research LULC brain tumor plant disease, LaTeX research paper"
        path="/research"
        schema={researchSchema}
      />

      <ResearchHero />
      <ResearchAreas />
      <Methodology />
      <Publications />
      <ResearchCTA />
    </>
  );
};

export default Research;