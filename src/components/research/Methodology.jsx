import { motion } from "framer-motion";
import {
  FaSearch,
  FaCodeBranch,
  FaChartBar,
  FaFileSignature,
} from "react-icons/fa";
import Container from "../common/Container";

const steps = [
  {
    step: "01",
    icon: FaSearch,
    title: "Topic & Literature Gap Analysis",
    description:
      "Systematic survey of recent IEEE, Elsevier, and Springer papers to define a novel problem statement for your Master's thesis or PhD research.",
    tag: "Novelty Framing",
  },
  {
    step: "02",
    icon: FaCodeBranch,
    title: "Dataset & Deep Learning Design",
    description:
      "Data preprocessing, augmentation, and custom ML/DL model development using CNNs, Vision Transformers, U-Net, LLMs, or hybrid architectures.",
    tag: "Model Engineering",
  },
  {
    step: "03",
    icon: FaChartBar,
    title: "Experiments, Ablation & Metrics",
    description:
      "Rigorous training, cross-validation, SOTA baseline comparisons, ablation studies, and explainability visualizations (Grad-CAM, SHAP, ROC/Dice).",
    tag: "Empirical Rigor",
  },
  {
    step: "04",
    icon: FaFileSignature,
    title: "Manuscript Writing & Submission",
    description:
      "Publication-ready LaTeX/IEEE formatting, high-resolution architecture diagrams, plagiarism checks, and reviewer response support.",
    tag: "Publication Ready",
  },
];

const Methodology = () => {
  return (
    <section className="relative overflow-hidden border-t border-slate-200/90 bg-gradient-to-b from-[#E6F0FA] via-[#F8FAFC] to-[#EEF2F7] py-10 lg:py-12">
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
            Scholar &amp; Master&apos;s Research Workflow
          </span>

          <h2 className="font-display mt-3 text-3xl font-extrabold leading-[1.14] tracking-[-0.025em] text-slate-900 sm:text-4xl">
            From Idea to{" "}
            <span className="bg-gradient-to-r from-[#F26522] via-[#EA580C] to-[#C81E2B] bg-clip-text text-transparent">
              Peer-Reviewed Publication
            </span>
          </h2>

          <p className="mt-2.5 text-sm leading-6 text-slate-600 sm:text-[15px]">
            A structured, transparent research methodology built for academic
            rigor, reproducibility, and high acceptance standards.
          </p>
        </motion.div>

        {/* 4-Step Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {steps.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.3,
                  delay: index * 0.04,
                  ease: "easeOut",
                }}
                whileHover={{ y: -3 }}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border-2 border-slate-300 bg-white p-5 shadow-[0_8px_24px_rgba(15,23,42,0.06)] transition-all duration-200 hover:border-[#F26522] hover:shadow-[0_14px_32px_rgba(15,23,42,0.11)]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-300 bg-[#DFF2FF] text-base text-[#0369A1] transition-colors group-hover:border-[#F26522] group-hover:bg-[#F26522] group-hover:text-white">
                      <Icon />
                    </div>
                    <span className="font-display text-2xl font-extrabold text-slate-200 transition-colors group-hover:text-[#F26522]/40">
                      {item.step}
                    </span>
                  </div>

                  <span className="mt-3.5 inline-block rounded-md bg-orange-50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#F26522]">
                    {item.tag}
                  </span>

                  <h3 className="font-display mt-2 text-base font-bold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-1.5 text-[13px] leading-5 text-slate-600">
                    {item.description}
                  </p>
                </div>

                <div className="mt-4 h-1 w-12 rounded-full bg-gradient-to-r from-[#0369A1] to-[#F26522]" />
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};

export default Methodology;