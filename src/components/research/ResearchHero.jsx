import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaFlask,
  FaBrain,
  FaGlobeAsia,
  FaBookOpen,
  FaCheckCircle,
  FaMicroscope,
} from "react-icons/fa";
import Container from "../common/Container";

const provenBreakthroughs = [
  {
    icon: FaGlobeAsia,
    tag: "Geoscience & Remote Sensing",
    title: "LULC & Satellite Intelligence",
    detail: "Multi-spectral Land Use / Land Cover mapping & geospatial modeling",
    tone: "border-sky-300 bg-[#DFF2FF] text-[#0369A1]",
  },
  {
    icon: FaBrain,
    tag: "Medical AI & Diagnostics",
    title: "Biomedical & Cross-Domain AI",
    detail: "Custom deep learning architectures, baselines & reproducible studies across any discipline",
    tone: "border-rose-300 bg-rose-50 text-[#C81E2B]",
  },
  {
    icon: FaMicroscope,
    tag: "Cross-Domain Deep Learning",
    title: "Any Domain Scholar Support",
    detail: "End-to-end architecture design, experiments & journal publication",
    tone: "border-orange-300 bg-orange-50 text-[#F26522]",
  },
];

const scholarHighlights = [
  "PhD & Master's Thesis Research",
  "IEEE / Scopus / SCI Journal Support",
  "Custom DL & Transformer Models",
  "Reproducible Code & Datasets",
];

const ResearchHero = () => {
  return (
    <section className="relative overflow-hidden border-b border-slate-200/90 bg-gradient-to-br from-[#E3F1FF] via-[#F8FAFC] to-[#FFF3EB] pt-28 pb-10 sm:pt-32 lg:pt-36 lg:pb-12">
      {/* Subtle Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-16 h-72 w-72 rounded-full bg-sky-300/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-[#F26522]/20 blur-3xl"
      />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-7">
          {/* LEFT: Primary Flagship Research Positioning */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="flex flex-col justify-between rounded-3xl border-2 border-slate-300/90 bg-white/95 p-6 shadow-[0_16px_42px_rgba(15,23,42,0.08)] sm:p-8 lg:col-span-7"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-sky-300 bg-[#DFF2FF] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0369A1]">
                  <FaFlask className="text-xs text-[#F26522]" />
                  Core Flagship Division
                </span>

                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C81E2B] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white shadow-xs">
                  <FaBookOpen className="text-[9px]" />
                  AI Research &amp; Publications
                </span>
              </div>

              <h1 className="font-display mt-4 text-3xl font-extrabold leading-[1.12] tracking-[-0.03em] text-slate-900 sm:text-4xl lg:text-[42px]">
                Advancing{" "}
                <span className="bg-gradient-to-r from-[#F26522] via-[#EA580C] to-[#C81E2B] bg-clip-text text-transparent">
                  AI &amp; Deep Learning
                </span>{" "}
                Research Across{" "}
                <span className="text-[#0369A1]">Every Domain</span>
              </h1>

              <p className="mt-3.5 text-sm leading-6 text-slate-600 sm:text-[15px] sm:leading-7">
                As a specialized AI research and publication organization, we
                partner with <strong>PhD scholars, Master&apos;s researchers</strong>,
                and academic institutions across all disciplines—designing
                state-of-the-art Machine Learning and Deep Learning models from
                problem formulation to peer-reviewed publication.
              </p>

              {/* CTAs */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    window.dispatchEvent(new Event("open-consultation"))
                  }
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F26522] to-[#EA580C] px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_22px_rgba(242,101,34,0.32)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(242,101,34,0.44)]"
                >
                  <span>Start Research Consultation</span>
                  <FaArrowRight className="text-xs" />
                </button>

                <a
                  href="#research-areas"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-slate-300 bg-[#F8FAFC] px-5 py-3 text-sm font-semibold text-slate-800 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0369A1] hover:bg-white hover:text-[#0369A1]"
                >
                  <span>Explore Research Domains</span>
                </a>

                <Link
                  to="/contact"
                  className="inline-flex items-center text-xs font-bold uppercase tracking-[0.12em] text-[#0369A1] underline-offset-4 hover:text-[#F26522] hover:underline"
                >
                  Submit Topic
                </Link>
              </div>
            </div>

            {/* Scholar Deliverable Strip */}
            <div className="mt-6 grid grid-cols-1 gap-2.5 border-t border-slate-200 pt-5 sm:grid-cols-2">
              {scholarHighlights.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-2 text-xs font-semibold text-slate-700"
                >
                  <FaCheckCircle className="shrink-0 text-xs text-emerald-600" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT: Proven Research Spotlight Card */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05, ease: "easeOut" }}
            className="relative flex flex-col justify-between overflow-hidden rounded-3xl border-2 border-slate-300/90 bg-white p-6 shadow-[0_16px_42px_rgba(15,23,42,0.08)] sm:p-7 lg:col-span-5"
          >
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#0369A1] via-[#F26522] to-[#C81E2B]"
            />
            <div className="absolute right-6 top-0 rounded-b-lg bg-[#C81E2B] px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white shadow-xs">
              Proven Track Record
            </div>

            <div className="mt-2">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#0369A1]">
                Applied AI &amp; Published Domains
              </p>
              <h2 className="font-display mt-1 text-xl font-bold text-slate-900">
                Real-World Research Milestones
              </h2>
              <p className="mt-1 text-xs leading-5 text-slate-600">
                Validated deep learning pipelines across earth observation,
                clinical diagnostics, and interdisciplinary sciences.
              </p>
            </div>

            <div className="my-4 space-y-3">
              {provenBreakthroughs.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-3.5 transition-all duration-200 hover:border-[#F26522]/50 hover:bg-white hover:shadow-xs"
                  >
                    <div
                      className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border text-base ${item.tone}`}
                    >
                      <Icon />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-slate-500">
                        {item.tag}
                      </span>
                      <h3 className="font-display text-sm font-bold text-slate-900">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-xs leading-5 text-slate-600">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex items-center justify-between border-t border-slate-200 pt-3.5 text-xs">
              <span className="font-semibold text-slate-700">
                Custom Research in Any Field
              </span>
              <a
                href="#publications"
                className="inline-flex items-center gap-1.5 font-bold text-[#F26522] hover:text-[#C81E2B]"
              >
                <span>View Publications</span>
                <FaArrowRight className="text-[10px]" />
              </a>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

export default ResearchHero;