export const TRAINING_BANNER_CONFIG = {
  enabled: true, // Set to false to temporarily hide the popup
  delayMs: 5000, // Opens after 5 seconds (SEO & UX friendly)
  sessionKey: "webhead_training_popup_seen_v1", // Change v1 -> v2 when launching a new campaign
};

export const trainingBanners = [
  {
    id: "ai-dl-cohort",
    badge: "Admissions Open • New Cohort",
    tag: "Live + Hands-On Labs",
    title: "Applied AI, Deep Learning & GenAI Bootcamp",
    subtitle:
      "Master PyTorch, LLMs, RAG pipelines, and real-world research implementation with live mentorship from Webhead Academy.",
    startDate: "Next Batch: January 2027",
    mode: "Online / Hybrid (India & GCC)",
    highlights: [
      "Live instructor-led sessions & capstone project",
      "Research paper & portfolio guidance included",
      "Industry-recognized completion certificate",
    ],
    // Drop a poster image in public/banners/ and set e.g. "/banners/ai-bootcamp.jpg"
    // Leave empty ("") to use the clean coded banner layout
    image: "",
    imageAlt: "Webhead Academy Applied AI & Deep Learning Training",
    ctaText: "Enroll / Request Syllabus",
    secondaryLink: "/training",
    secondaryText: "Explore All Programs",
  },
  {
    id: "research-publication-track",
    badge: "For PhD & Master's Scholars",
    tag: "IEEE • Scopus • SCI",
    title: "AI Research Paper, Thesis & Publication Mentorship",
    subtitle:
      "End-to-end Deep Learning implementation, ablation studies, and manuscript readiness across LULC, Medical AI, Agri-AI & more.",
    startDate: "Rolling Mentorship Slots",
    mode: "1-on-1 Guided Track",
    highlights: [
      "Problem formulation, datasets & SOTA model design",
      "Reproducible Python/PyTorch code & benchmarks",
      "IEEE, Springer, Elsevier & Scopus formatting support",
    ],
    image: "",
    imageAlt: "Webhead Technologies PhD and Master's Research Support",
    ctaText: "Book Research Consultation",
    secondaryLink: "/research",
    secondaryText: "View Research Tracks",
  },
];