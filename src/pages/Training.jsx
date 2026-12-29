import SeoHead from "../components/common/SeoHead";
import {
  TrainingHero,
  TrainingDomains,
  DeliveryModels,
  CertificationSection,
  TrainingCTA,
} from "../components/training";

const trainingSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Webhead Academy Technology & Corporate Training Programs",
  itemListElement: [
    {
      "@type": "Course",
      position: 1,
      name: "Artificial Intelligence, Machine Learning & Generative AI Training",
      description:
        "Live instructor-led training with hands-on PyTorch, LLM, and RAG labs.",
      provider: {
        "@type": "Organization",
        name: "Webhead Technologies",
        sameAs: "https://webhead.co.in",
      },
    },
    {
      "@type": "Course",
      position: 2,
      name: "Cloud Computing, DevOps & Cybersecurity Certification Programs",
      description:
        "Enterprise-ready AWS, Docker, Kubernetes, and SecOps training for students and corporate teams.",
      provider: {
        "@type": "Organization",
        name: "Webhead Technologies",
        sameAs: "https://webhead.co.in",
      },
    },
    {
      "@type": "Course",
      position: 3,
      name: "Full Stack Development, Data Analytics & Power BI Programs",
      description:
        "Project-based training in React, Node.js, Power BI, and analytics with placement assistance.",
      provider: {
        "@type": "Organization",
        name: "Webhead Technologies",
        sameAs: "https://webhead.co.in",
      },
    },
  ],
};

const Training = () => {
  return (
    <>
      <SeoHead
        title="AI, Data Science, Cloud, Cyber Security & Corporate Training Programs | Webhead Academy"
        description="Live online, classroom, hybrid, and corporate training programs in Artificial Intelligence, Deep Learning, Cloud Computing, Cybersecurity, Power BI, Full Stack Development, and Faculty Development across India & the GCC."
        keywords="AI training programs India, corporate IT training GCC, deep learning certification course, data science bootcamp, faculty development program FDP, workshops seminars webinars, Webhead Academy"
        path="/training"
        schema={trainingSchema}
      />

      <TrainingHero />
      <TrainingDomains />
      <DeliveryModels />
      <CertificationSection />
      <TrainingCTA />
    </>
  );
};

export default Training;