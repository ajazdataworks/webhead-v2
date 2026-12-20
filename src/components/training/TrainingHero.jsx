import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaGraduationCap,
  FaCheckCircle,
} from "react-icons/fa";

const highlights = [
  "Live Instructor Led",
  "Industry Projects",
  "Globally Recognized Certifications",
  "Placement Assistance",
];

const TrainingHero = () => {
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

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="relative grid grid-cols-1 overflow-hidden rounded-3xl border-2 border-slate-300/90 bg-white/95 shadow-[0_18px_46px_rgba(15,23,42,0.09)] lg:grid-cols-12 lg:items-stretch"
        >
          {/* Top Tri-Color Accent Bar */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-20 h-1.5 bg-gradient-to-r from-[#0369A1] via-[#F26522] to-[#C81E2B]"
          />

          {/* LEFT: Content Panel */}
          <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-7 lg:p-10">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-sky-300 bg-[#DFF2FF] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0369A1]">
                <FaGraduationCap className="text-xs text-[#F26522]" />
                Enterprise Learning
              </span>
              <span className="inline-flex items-center rounded-full bg-[#C81E2B] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white shadow-xs">
                India &amp; GCC
              </span>
            </div>

            <h1 className="font-display mt-4 text-3xl font-extrabold leading-[1.1] tracking-[-0.03em] text-slate-900 sm:text-4xl xl:text-5xl">
              Transform{" "}
              <span className="bg-gradient-to-r from-[#F26522] via-[#EA580C] to-[#C81E2B] bg-clip-text text-transparent">
                Professionals
              </span>{" "}
              Into{" "}
              <span className="text-[#0369A1]">Industry Leaders</span>
            </h1>

            <p className="mt-3.5 max-w-2xl text-sm leading-6 text-slate-600 sm:text-[15px] sm:leading-7">
              Accelerate careers through globally relevant training programs in
              Artificial Intelligence, Data Analytics, Cloud Computing,
              Cybersecurity, Software Engineering, Digital Transformation, and
              emerging technologies.
            </p>

            {/* CTA Row */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#training-domains"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F26522] to-[#EA580C] px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_22px_rgba(242,101,34,0.32)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(242,101,34,0.44)]"
              >
                <span>Explore Programs</span>
                <FaArrowRight className="text-xs transition-transform duration-200 group-hover:translate-x-1" />
              </a>

              <button
                type="button"
                onClick={() =>
                  window.dispatchEvent(new Event("open-consultation"))
                }
                className="inline-flex items-center gap-2 rounded-full border-2 border-slate-300 bg-[#F8FAFC] px-6 py-3 text-sm font-semibold text-slate-800 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0369A1] hover:bg-white hover:text-[#0369A1]"
              >
                Corporate Training
              </button>

              <Link
                to="/contact"
                className="inline-flex items-center px-1 text-xs font-bold uppercase tracking-[0.12em] text-[#0369A1] underline-offset-4 hover:text-[#F26522] hover:underline"
              >
                Talk to Advisor
              </Link>
            </div>

            {/* Highlights */}
            <div className="mt-6 grid grid-cols-1 gap-2.5 border-t border-slate-200 pt-5 sm:grid-cols-2">
              {highlights.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-2 text-xs font-semibold text-slate-700 sm:text-sm"
                >
                  <FaCheckCircle className="shrink-0 text-xs text-emerald-600" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: Seamless Full-Bleed Image Panel */}
          <div className="relative min-h-[280px] border-t-2 border-slate-200 bg-slate-900 lg:col-span-5 lg:min-h-full lg:border-t-0 lg:border-l">
            <img
              src="/portraits/Training.jpg"
              alt="Instructor-led enterprise training session at Webhead Academy"
              loading="eager"
              className="h-full w-full object-cover object-center"
            />

            {/* Subtle Edge Blend & Academy Caption */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/10 to-transparent"
            />

            <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/15 bg-slate-950/65 px-4 py-3 text-white backdrop-blur-md">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-sky-300">
                Webhead Academy
              </p>
              <p className="font-display mt-0.5 text-sm font-bold">
                Hands-On Labs &amp; Enterprise Cohorts
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TrainingHero;