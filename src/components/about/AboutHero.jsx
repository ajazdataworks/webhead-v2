import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaBuilding,
  FaGlobeAsia,
  FaBrain,
  FaCheckCircle,
} from "react-icons/fa";
import Container from "../common/Container";

const pillars = [
  {
    icon: FaBrain,
    tag: "Applied AI & Research",
    title: "AI & Innovation",
    detail:
      "Enterprise AI systems, deep learning architectures, and peer-reviewed research.",
    tone: "border-orange-300 bg-orange-50 text-[#F26522]",
  },
  {
    icon: FaBuilding,
    tag: "Engineering & Talent",
    title: "Enterprise Solutions",
    detail:
      "Secure, scalable digital platforms and workforce upskilling programs.",
    tone: "border-sky-300 bg-[#DFF2FF] text-[#0369A1]",
  },
  {
    icon: FaGlobeAsia,
    tag: "Regional Delivery",
    title: "India & GCC Vision",
    detail:
      "Supporting organizations and scholars with global engineering standards.",
    tone: "border-rose-300 bg-rose-50 text-[#C81E2B]",
  },
];

const highlights = [
  "AI, Cloud & Cybersecurity",
  "PhD & Master's Research Support",
  "LULC, Geoscience & Medical AI",
  "Corporate & Cohort Training",
];

const AboutHero = () => {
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
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="flex flex-col justify-between rounded-3xl border-2 border-slate-300/90 bg-white/95 p-6 shadow-[0_16px_42px_rgba(15,23,42,0.08)] sm:p-8 lg:col-span-7 lg:p-9"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-sky-300 bg-[#DFF2FF] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0369A1]">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[#F26522]"
                  />
                  About Webhead Technologies
                </span>
                <span className="inline-flex items-center rounded-full bg-[#C81E2B] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white shadow-xs">
                  India &amp; GCC
                </span>
              </div>

              <h1 className="font-display mt-4 text-3xl font-extrabold leading-[1.12] tracking-[-0.03em] text-slate-900 sm:text-4xl lg:text-[44px]">
                Engineering{" "}
                <span className="bg-gradient-to-r from-[#F26522] via-[#EA580C] to-[#C81E2B] bg-clip-text text-transparent">
                  Intelligent
                </span>{" "}
                Digital Futures
              </h1>

              <p className="mt-3.5 max-w-2xl text-sm leading-6 text-slate-600 sm:text-[15px] sm:leading-7">
                Webhead Technologies delivers enterprise AI, intelligent
                automation, research-driven innovation, workforce development,
                and digital transformation solutions that empower organizations
                worldwide.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F26522] to-[#EA580C] px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_22px_rgba(242,101,34,0.32)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(242,101,34,0.44)]"
                >
                  <span>Contact Us</span>
                  <FaArrowRight className="text-xs transition-transform duration-200 group-hover:translate-x-1" />
                </Link>

                <Link
                  to="/solutions"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-slate-300 bg-[#F8FAFC] px-5 py-3 text-sm font-semibold text-slate-800 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0369A1] hover:bg-white hover:text-[#0369A1]"
                >
                  Explore Solutions
                </Link>

                <button
                  type="button"
                  onClick={() =>
                    window.dispatchEvent(new Event("open-consultation"))
                  }
                  className="inline-flex items-center text-xs font-bold uppercase tracking-[0.12em] text-[#0369A1] underline-offset-4 hover:text-[#F26522] hover:underline"
                >
                  Consult Now
                </button>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-2.5 border-t border-slate-200 pt-5 sm:grid-cols-2">
              {highlights.map((item) => (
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

          {/* Right */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05, ease: "easeOut" }}
            className="relative flex flex-col justify-between overflow-hidden rounded-3xl border-2 border-slate-300/90 bg-white p-6 shadow-[0_16px_42px_rgba(15,23,42,0.08)] sm:p-7 lg:col-span-5"
          >
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#0369A1] via-[#F26522] to-[#C81E2B]"
            />

            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#0369A1]">
                Core Pillars
              </p>
              <h2 className="font-display mt-1 text-xl font-bold text-slate-900">
                How We Create Value
              </h2>
            </div>

            <div className="my-4 space-y-3">
              {pillars.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-3.5 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-3.5 transition-all duration-200 hover:border-[#F26522]/50 hover:bg-white hover:shadow-xs"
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
                Research &amp; Enterprise Ready
              </span>
              <Link
                to="/research"
                className="inline-flex items-center gap-1.5 font-bold text-[#F26522] hover:text-[#C81E2B]"
              >
                <span>Explore Research</span>
                <FaArrowRight className="text-[10px]" />
              </Link>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

export default AboutHero;