import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaDownload,
  FaCheckCircle,
  FaShieldAlt,
} from "react-icons/fa";
import Container from "../common/Container";

const features = [
  "Industry-Aligned Curriculum",
  "Hands-on Projects & Certifications",
  "Career Guidance & Placement Support",
];

const TrainingCTA = () => {
  return (
    <section className="relative overflow-hidden border-t border-slate-200/90 bg-gradient-to-br from-[#E3F1FF] via-[#F8FAFC] to-[#FFF3EB] py-10 lg:py-12">
      {/* Subtle Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-sky-300/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-[#F26522]/20 blur-3xl"
      />

      <Container className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="relative overflow-hidden rounded-3xl border-2 border-slate-300/90 bg-white px-6 py-7 text-center shadow-[0_16px_42px_rgba(15,23,42,0.08)] sm:px-9 lg:px-12 lg:py-9"
        >
          {/* Top Tri-Color Accent Bar */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#0369A1] via-[#F26522] to-[#C81E2B]"
          />

          {/* Badges */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-sky-300 bg-[#DFF2FF] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0369A1]">
              <FaCheckCircle className="text-xs text-[#F26522]" />
              Begin Your Learning Journey
            </span>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C81E2B] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white shadow-xs">
              <FaShieldAlt className="text-[9px]" />
              India &amp; GCC
            </span>
          </div>

          {/* Heading */}
          <h2 className="font-display mt-3.5 text-3xl font-extrabold leading-[1.14] tracking-[-0.025em] text-slate-900 sm:text-4xl lg:text-5xl">
            Build Skills That{" "}
            <span className="bg-gradient-to-r from-[#F26522] via-[#EA580C] to-[#C81E2B] bg-clip-text text-transparent">
              Shape Tomorrow
            </span>
          </h2>

          {/* Description */}
          <p className="mx-auto mt-3 max-w-3xl text-sm leading-6 text-slate-600 sm:text-[15px] sm:leading-7">
            Whether you&apos;re a student, working professional, entrepreneur, or
            enterprise, Webhead Academy provides future-ready learning
            experiences designed to accelerate careers, improve workforce
            capabilities, and prepare organizations for digital transformation.
          </p>

          {/* Actions */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#F26522] to-[#EA580C] px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_22px_rgba(242,101,34,0.32)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(242,101,34,0.44)]"
            >
              <span>Talk To An Advisor</span>
              <FaArrowRight className="text-xs transition-transform duration-200 group-hover:translate-x-1" />
            </Link>

            <button
              type="button"
              onClick={() =>
                window.dispatchEvent(new Event("open-consultation"))
              }
              className="group inline-flex items-center gap-2.5 rounded-full border-2 border-slate-300 bg-[#F8FAFC] px-6 py-3 text-sm font-semibold text-slate-800 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0369A1] hover:bg-white hover:text-[#0369A1]"
            >
              <FaDownload className="text-xs text-[#0369A1] transition-transform duration-200 group-hover:-translate-y-0.5" />
              <span>Download Brochure</span>
            </button>
          </div>

          {/* Bottom Features */}
          <div className="mt-6 grid grid-cols-1 gap-3 text-left sm:grid-cols-3">
            {features.map((item) => (
              <div
                key={item}
                className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-xs font-semibold text-slate-700 sm:text-sm"
              >
                <FaCheckCircle className="shrink-0 text-sm text-emerald-600" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
};

export default TrainingCTA;