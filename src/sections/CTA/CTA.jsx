import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaArrowRight, FaPhoneAlt, FaCheck } from "react-icons/fa";
import Container from "../common/Container";

const trustHighlights = [
  "Enterprise Solutions",
  "AI & Automation",
  "Skilled Workforce",
  "Professional Education",
  "Research & Consulting",
];

const CTA = () => {
  return (
    <section
      id="cta"
      className="relative overflow-hidden border-t border-slate-200/80 bg-gradient-to-b from-[#E6F0FA] via-[#F1F5F9] to-[#E8EEF5] py-14 lg:py-18"
    >
      {/* Subtle Ambient Accents */}
      <div className="pointer-events-none absolute -left-24 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-sky-200/50 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-orange-200/45 blur-3xl" />

      <Container className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="relative overflow-hidden rounded-3xl border border-slate-300/90 bg-white px-6 py-10 text-center shadow-[0_16px_42px_rgba(15,23,42,0.08)] sm:px-10 lg:px-14 lg:py-12"
        >
          {/* Top Crimson Ribbon (Matches Services & Testimonials) */}
          <div className="absolute left-1/2 top-0 -translate-x-1/2 rounded-b-lg bg-[#C81E2B] px-4 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white shadow-sm">
            Priority Onboarding
          </div>

          <div className="relative z-10 mx-auto max-w-3xl pt-2">
            {/* Eyebrow Badge */}
            <span className="inline-flex items-center gap-2 rounded-full border border-sky-300/80 bg-[#DFF2FF] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0369A1]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F26522]" />
              Let&apos;s Build the Future Together
            </span>

            {/* Heading */}
            <h2 className="font-display mt-4 text-2xl font-bold leading-[1.15] tracking-[-0.025em] text-slate-900 sm:text-3xl lg:text-[38px]">
              Ready to Transform Your{" "}
              <span className="bg-gradient-to-r from-[#F26522] to-[#EA580C] bg-clip-text text-transparent">
                Organization?
              </span>
            </h2>

            {/* Description */}
            <p className="mx-auto mt-3.5 max-w-2xl text-sm leading-6 text-slate-600 sm:text-[15px] sm:leading-7">
              Whether you need enterprise software, AI solutions, skilled
              workforce services, professional education, or strategic
              consulting, Webhead Technologies is ready to become your long-term
              technology partner.
            </p>

            {/* Action Buttons */}
            <div className="mt-7 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <button
                type="button"
                onClick={() =>
                  window.dispatchEvent(new Event("open-consultation"))
                }
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#F26522] to-[#EA580C] px-7 py-3 text-sm font-semibold text-white shadow-[0_8px_22px_rgba(242,101,34,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(242,101,34,0.45)] sm:w-auto"
              >
                Schedule a Consultation
                <FaArrowRight className="text-xs" />
              </button>

              <Link
                to="/contact"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-slate-300 bg-[#F8FAFC] px-7 py-3 text-sm font-semibold text-slate-800 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0369A1] hover:bg-white hover:text-[#0369A1] sm:w-auto"
              >
                <FaPhoneAlt className="text-xs text-[#F26522]" />
                Contact Our Team
              </Link>
            </div>

            {/* Clean Trust Strip */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5 border-t border-slate-200/90 pt-6">
              {trustHighlights.map((item) => (
                <div
                  key={item}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-[#F8FAFC] px-3.5 py-1.5 text-xs font-semibold text-slate-700"
                >
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-50 text-[9px] text-emerald-600 ring-1 ring-emerald-200">
                    <FaCheck />
                  </span>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
};

export default CTA;