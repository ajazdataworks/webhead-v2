import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaArrowRight, FaFlask, FaGlobeAsia } from "react-icons/fa";
import Container from "../common/Container";

const ContactHero = () => {
  return (
    <section className="relative overflow-hidden border-b border-slate-200/90 bg-gradient-to-br from-[#E3F1FF] via-[#F8FAFC] to-[#FFF3EB] pb-10 lg:pb-12">
      {/* Subtle Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-sky-300/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-[#F26522]/20 blur-3xl"
      />

      <Container className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl border-2 border-slate-300/90 bg-white/95 px-6 py-7 text-center shadow-[0_16px_42px_rgba(15,23,42,0.08)] sm:px-10 lg:py-8"
        >
          {/* Top Accent Bar */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#0369A1] via-[#F26522] to-[#C81E2B]"
          />

          {/* Badges */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-sky-300 bg-[#DFF2FF] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0369A1]">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#F26522]"
              />
              Contact Us
            </span>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C81E2B] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white shadow-xs">
              <FaGlobeAsia className="text-[9px]" />
              India &amp; GCC
            </span>
          </div>

          {/* Heading */}
          <h1 className="font-display mt-3.5 text-3xl font-extrabold leading-[1.12] tracking-[-0.03em] text-slate-900 sm:text-4xl lg:text-[46px]">
            Let&apos;s Build the{" "}
            <span className="bg-gradient-to-r from-[#F26522] via-[#EA580C] to-[#C81E2B] bg-clip-text text-transparent">
              Future Together
            </span>
          </h1>

          {/* Description */}
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:text-[15px] sm:leading-7">
            Whether you&apos;re looking for AI solutions, enterprise software,
            research paper &amp; deep learning collaboration, or professional
            training, our team is ready to help transform your ideas into
            reality.
          </p>

          {/* Actions */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() =>
                window.dispatchEvent(new Event("open-consultation"))
              }
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F26522] to-[#EA580C] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(242,101,34,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_26px_rgba(242,101,34,0.42)]"
            >
              <span>Schedule Consultation</span>
              <FaArrowRight className="text-xs transition-transform duration-200 group-hover:translate-x-1" />
            </button>

            <Link
              to="/solutions"
              className="inline-flex items-center gap-2 rounded-full border-2 border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0369A1] hover:text-[#0369A1]"
            >
              <span>Explore Solutions</span>
            </Link>

            <Link
              to="/research"
              className="inline-flex items-center gap-2 rounded-full border-2 border-sky-200 bg-[#DFF2FF]/70 px-5 py-2.5 text-sm font-semibold text-[#0369A1] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0369A1] hover:bg-[#DFF2FF]"
            >
              <FaFlask className="text-xs text-[#F26522]" />
              <span>AI Research</span>
            </Link>
          </div>
        </motion.div>
      </Container>
    </section>
  );
};

export default ContactHero;