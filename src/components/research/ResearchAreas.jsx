import { motion } from "framer-motion";
import {
  FaGlobeAsia,
  FaSeedling,
  FaBrain,
  FaSatellite,
  FaLayerGroup,
  FaRobot,
  FaGraduationCap,
  FaArrowRight,
  FaMicrochip,
} from "react-icons/fa";
import Container from "../common/Container";

const researchDomains = [
  {
    icon: FaGlobeAsia,
    featured: true,
    badge: "Proven Domain",
    title: "LULC & Remote Sensing AI",
    description:
      "High-precision Land Use and Land Cover (LULC) classification, change detection, and spatio-temporal analysis using Sentinel, Landsat, and hyperspectral imagery.",
    models: ["U-Net", "DeepLabV3+", "Swin Transformer", "ResNet"],
    tone: {
      icon: "border-orange-300 bg-orange-50 text-[#F26522] group-hover:bg-[#F26522] group-hover:text-white",
      bar: "from-[#F26522] via-[#EA580C] to-[#C81E2B]",
      dot: "bg-[#F26522]",
    },
  },
  {
    icon: FaSeedling,
    featured: true,
    badge: "Proven Domain",
    title: "Plant Disease & Agri-AI",
    description:
      "Leaf and fruit disease detection, severity grading, and crop-health diagnostics across Groundnut, Tomato, Apple, and diverse fruit and orchard crops.",
    models: ["Groundnut & Tomato", "Apple & Fruits", "EfficientNet / ViT", "Leaf Segmentation"],
    tone: {
      icon: "border-emerald-300 bg-emerald-50 text-emerald-700 group-hover:bg-emerald-600 group-hover:text-white",
      bar: "from-emerald-600 via-teal-500 to-[#0369A1]",
      dot: "bg-emerald-600",
    },
  },
  {
    icon: FaBrain,
    featured: true,
    badge: "Proven Domain",
    title: "Medical Imaging & Brain Tumor AI",
    description:
      "Automated brain tumor detection, MRI multi-modal segmentation, and explainable clinical deep learning pipelines for healthcare diagnostics.",
    models: ["3D U-Net", "Vision Transformers", "Grad-CAM", "YOLOv8 / Mask R-CNN"],
    tone: {
      icon: "border-rose-300 bg-rose-50 text-[#C81E2B] group-hover:bg-[#C81E2B] group-hover:text-white",
      bar: "from-[#C81E2B] via-rose-500 to-[#F26522]",
      dot: "bg-[#C81E2B]",
    },
  },
  {
    icon: FaSatellite,
    featured: true,
    badge: "Proven Domain",
    title: "Geoscience & Environmental Modeling",
    description:
      "Deep learning for flood susceptibility, crop yield forecasting, glacial/terrain monitoring, climate analytics, and GIS-integrated predictive systems.",
    models: ["ConvLSTM", "Spatial-Temporal GNN", "Random Forest + DL", "PINNs"],
    tone: {
      icon: "border-sky-300 bg-[#DFF2FF] text-[#0369A1] group-hover:bg-[#0369A1] group-hover:text-white",
      bar: "from-[#0369A1] via-sky-500 to-blue-600",
      dot: "bg-[#0369A1]",
    },
  },
  {
    icon: FaLayerGroup,
    title: "Deep Learning & Computer Vision",
    description:
      "Novel neural architecture design, hybrid attention mechanisms, object detection, and benchmark validation for high-impact journal manuscripts.",
    models: ["CNN-ViT Hybrids", "Self-Supervised", "Diffusion Models", "Attention Nets"],
    tone: {
      icon: "border-indigo-300 bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white",
      bar: "from-indigo-600 via-blue-500 to-sky-400",
      dot: "bg-indigo-600",
    },
  },
  {
    icon: FaRobot,
    title: "Generative AI, NLP & LLMs",
    description:
      "Domain-adapted Large Language Models, Retrieval-Augmented Generation (RAG), sentiment/discourse mining, and multimodal foundation models.",
    models: ["LLaMA / Mistral", "RAG Pipelines", "BERT / RoBERTa", "Multimodal LLMs"],
    tone: {
      icon: "border-cyan-300 bg-cyan-50 text-cyan-700 group-hover:bg-cyan-600 group-hover:text-white",
      bar: "from-cyan-600 via-sky-500 to-[#0369A1]",
      dot: "bg-cyan-600",
    },
  },
  {
    icon: FaGraduationCap,
    title: "Cross-Domain Scholar & Master's R&D",
    description:
      "Tailored research formulation, simulation, statistical validation, and manuscript preparation across Engineering, Sciences, Finance, Agriculture, and Healthcare.",
    models: ["PyTorch / TensorFlow", "Ablation Studies", "LaTeX / IEEE Format", "Reviewer Revision"],
    tone: {
      icon: "border-amber-300 bg-amber-50 text-amber-700 group-hover:bg-[#F26522] group-hover:text-white",
      bar: "from-[#F26522] via-amber-500 to-[#0369A1]",
      dot: "bg-[#F26522]",
    },
  },
];

const latestModels = [
  "Vision Transformers (ViT / Swin)",
  "U-Net & 3D Medical Segmentation",
  "Hybrid CNN-Attention Networks",
  "Diffusion & Generative Models",
  "LLMs, LoRA & RAG Systems",
  "Graph Neural Networks (GNN)",
  "Time-Series Transformers & LSTM",
  "Explainable AI (SHAP / Grad-CAM)",
  "Plant Pathology (CNN / ViT)",
];

const ResearchAreas = () => {
  return (
    <section
      id="research-areas"
      className="relative overflow-hidden border-t border-slate-200/90 bg-gradient-to-b from-[#EEF2F7] via-[#F8FAFC] to-[#E6F0FA] py-10 lg:py-12"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-sky-200/45 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-orange-200/40 blur-3xl"
      />

      <Container className="relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="mx-auto mb-7 max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-300/80 bg-[#DFF2FF] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0369A1]">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#F26522]"
            />
            Research Domains &amp; Deep Learning Stack
          </span>

          <h2 className="font-display mt-3 text-3xl font-extrabold leading-[1.14] tracking-[-0.025em] text-slate-900 sm:text-4xl">
            Multi-Domain{" "}
            <span className="bg-gradient-to-r from-[#F26522] via-[#EA580C] to-[#C81E2B] bg-clip-text text-transparent">
              AI &amp; Deep Learning
            </span>{" "}
            Excellence
          </h2>

          <p className="mt-2.5 text-sm leading-6 text-slate-600 sm:text-[15px]">
            From proven work in LULC, Plant Diseases (Groundnut, Tomato, Apple
            &amp; crops), Geoscience, and Brain Tumor Detection to custom
            research papers for Master&apos;s and PhD scholars in any domain.
          </p>
        </motion.div>

        {/* Domain Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {researchDomains.map((area, index) => {
            const Icon = area.icon;
            const isFeatured = Boolean(area.featured);

            return (
              <motion.article
                key={area.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.3,
                  delay: index * 0.03,
                  ease: "easeOut",
                }}
                whileHover={{ y: -3 }}
                className={`group flex h-full flex-col overflow-hidden rounded-2xl border-2 bg-white shadow-[0_8px_24px_rgba(15,23,42,0.07)] transition-all duration-200 hover:shadow-[0_14px_32px_rgba(15,23,42,0.12)] ${
                  isFeatured
                    ? "border-[#C81E2B]"
                    : "border-slate-300 hover:border-[#0369A1]"
                }`}
              >
                <div
                  aria-hidden="true"
                  className={`h-1.5 w-full bg-gradient-to-r ${area.tone.bar}`}
                />

                {/* Card Header */}
                <div className="flex items-center justify-between gap-2 border-b border-slate-200 bg-[#F8FAFC] px-4 py-3">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border text-base transition-colors duration-200 ${area.tone.icon}`}
                    >
                      <Icon />
                    </div>
                    <h3 className="font-display truncate text-sm font-bold text-slate-900">
                      {area.title}
                    </h3>
                  </div>

                  {isFeatured && (
                    <span className="shrink-0 rounded-md bg-[#C81E2B] px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.12em] text-white">
                      {area.badge}
                    </span>
                  )}
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col px-4 py-4">
                  <p className="text-[13px] leading-5 text-slate-600">
                    {area.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-200/80 pt-3">
                    {area.models.map((model) => (
                      <span
                        key={model}
                        className="rounded-md border border-slate-200 bg-[#F8FAFC] px-2 py-0.5 text-[11px] font-semibold text-slate-700"
                      >
                        {model}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Footer */}
                <div className="flex items-center justify-between border-t border-slate-200 bg-[#F8FAFC]/80 px-4 py-2">
                  <button
                    type="button"
                    onClick={() =>
                      window.dispatchEvent(new Event("open-consultation"))
                    }
                    className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#0369A1] transition-colors group-hover:text-[#F26522]"
                  >
                    <span>Propose Topic in This Domain</span>
                    <FaArrowRight className="text-[9px]" />
                  </button>
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 rounded-full ${area.tone.dot}`}
                  />
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Latest Deep Learning Models Strip */}
        <div className="mt-6 rounded-2xl border-2 border-slate-300/90 bg-white p-4 shadow-xs sm:p-5">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex shrink-0 items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-orange-300 bg-orange-50 text-sm text-[#F26522]">
                <FaMicrochip />
              </span>
              <div>
                <p className="font-display text-xs font-extrabold uppercase tracking-[0.12em] text-slate-900">
                  Latest Deep Learning Models We Implement
                </p>
                <p className="text-[11px] text-slate-500">
                  Benchmarked in PyTorch, TensorFlow &amp; Hugging Face
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {latestModels.map((model) => (
                <span
                  key={model}
                  className="rounded-full border border-sky-200 bg-[#DFF2FF]/75 px-3 py-1 text-[11px] font-semibold text-[#0369A1]"
                >
                  {model}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default ResearchAreas;