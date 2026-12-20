import { motion } from "framer-motion";
import {
  FaBookOpen,
  FaCheckCircle,
  FaArrowRight,
  FaAward,
} from "react-icons/fa";
import Container from "../common/Container";

const featuredWorks = [
  {
    domain: "Remote Sensing & LULC",
    venue: "IEEE / Earth Observation Track",
    title:
      "Multi-Scale Attention U-Net & Swin Transformer Fusion for High-Resolution Land Use and Land Cover (LULC) Classification",
    highlights: ["Sentinel-2 & Landsat", "96%+ OA Benchmark", "Spatio-Temporal Change"],
  },
  {
    domain: "Medical AI & Neuro-Imaging",
    venue: "Biomedical Signal & Image Processing",
    title:
      "Explainable Hybrid CNN-Vision Transformer Framework for Multi-Modal MRI Brain Tumor Segmentation and Grading",
    highlights: ["BraTS Benchmark", "3D Segmentation", "Grad-CAM Explainability"],
  },
  {
    domain: "Geoscience & Climate AI",
    venue: "Geoinformatics & Environmental Modeling",
    title:
      "Deep Spatio-Temporal Neural Networks for Terrain Vulnerability, Flood Susceptibility, and Geospatial Hazard Mapping",
    highlights: ["GIS & DEM Fusion", "ConvLSTM Architecture", "Uncertainty Quantification"],
  },
  {
    domain: "Interdisciplinary Deep Learning",
    venue: "Scopus / SCI Indexed Journals",
    title:
      "Custom Machine Learning & Deep Learning Architectures for Master's Dissertations & PhD Scholars Across Any Domain",
    highlights: ["Custom Datasets", "Complete Python Code", "End-to-End Paper Support"],
  },
];

const targetVenues = [
  "IEEE Transactions & Conferences",
  "Elsevier & Springer Journals",
  "SCI / SCIE (Q1 & Q2) Indexed",
  "Scopus & ACM Digital Library",
];

const Publications = () => {
  return (
    <section
      id="publications"
      className="relative overflow-hidden border-t border-slate-200/90 bg-gradient-to-b from-[#EEF2F7] via-[#F8FAFC] to-[#E6F0FA] py-10 lg:py-12"
    >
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
            <FaBookOpen className="text-xs text-[#F26522]" />
            Research Output &amp; Publication Tracks
          </span>

          <h2 className="font-display mt-3 text-3xl font-extrabold leading-[1.14] tracking-[-0.025em] text-slate-900 sm:text-4xl">
            Proven{" "}
            <span className="bg-gradient-to-r from-[#F26522] via-[#EA580C] to-[#C81E2B] bg-clip-text text-transparent">
              Research Contributions
            </span>{" "}
            &amp; Scholar Support
          </h2>

          <p className="mt-2.5 text-sm leading-6 text-slate-600 sm:text-[15px]">
            Representative research tracks demonstrating our capabilities in
            geospatial AI, medical diagnostics, and custom scholar publications.
          </p>
        </motion.div>

        {/* 2x2 Research Works Grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-5">
          {featuredWorks.map((work, index) => (
            <motion.article
              key={work.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.3,
                delay: index * 0.04,
                ease: "easeOut",
              }}
              whileHover={{ y: -3 }}
              className="flex flex-col justify-between overflow-hidden rounded-2xl border-2 border-slate-300 bg-white p-5 shadow-[0_8px_24px_rgba(15,23,42,0.06)] transition-all duration-200 hover:border-[#0369A1] hover:shadow-[0_14px_32px_rgba(15,23,42,0.11)]"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-[#DFF2FF] px-3 py-0.5 text-[11px] font-bold text-[#0369A1]">
                    {work.domain}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-md bg-[#C81E2B] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.1em] text-white">
                    <FaAward className="text-[9px]" />
                    {work.venue}
                  </span>
                </div>

                <h3 className="font-display mt-3 text-base font-bold leading-snug text-slate-900 sm:text-[17px]">
                  {work.title}
                </h3>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-3">
                <div className="flex flex-wrap gap-1.5">
                  {work.highlights.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-slate-200 bg-[#F8FAFC] px-2 py-0.5 text-[11px] font-medium text-slate-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    window.dispatchEvent(new Event("open-consultation"))
                  }
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#F26522] hover:text-[#C81E2B]"
                >
                  <span>Request Similar</span>
                  <FaArrowRight className="text-[10px]" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Target Venues Strip */}
        <div className="mt-6 rounded-2xl border-2 border-slate-300/90 bg-white px-5 py-4 shadow-xs">
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {targetVenues.map((venue) => (
              <div
                key={venue}
                className="flex items-center gap-2 text-xs font-semibold text-slate-800"
              >
                <FaCheckCircle className="shrink-0 text-emerald-600" />
                <span>{venue}</span>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Publications;