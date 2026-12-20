import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaArrowRight, FaPhoneAlt, FaCheck, FaClock } from "react-icons/fa";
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
      className="relative overflow-hidden border-t border-slate-200/90 bg-gradient-to-b from-[#EEF2F7] via-[#F8FAFC] to-[#E6F0FA] py-16 lg:py-20"
    >
      {/* Subtle Ambient Accents */}
      <div className="pointer-events-none absolute -left-24 top-12 h-72 w-72 rounded-full bg-sky-200/45 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-orange-200/40 blur-3xl" />

      <Container className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="relative overflow-hidden rounded-3xl border border-slate-300/90 bg-white shadow-[0_18px_46px_rgba(15,23,42,0.08)]"
        >
          {/* Top Accent Hairline */}
          <div className="h-[3px] w-full bg-gradient-to-r from-[#F26522] via-[#0369A1] to-[#C81E2B]" />

          <div className="grid grid-cols-1 items-center gap-8 p-6 sm:p-9 lg:grid-cols-12 lg:gap-10 lg:p-12">
            {/* Left Editorial Column */}
            <div className="text-left lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-sky-300/80 bg-[#DFF2FF] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0369A1]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F26522]" />
                Let&apos;s Build the Future Together
              </span>

              <h2 className="font-display mt-4 text-2xl font-extrabold leading-[1.14] tracking-[-0.025em] text-slate-900 sm:text-3xl lg:text-[40px]">
                Ready to Transform Your{" "}
                <span className="bg-gradient-to-r from-[#F26522] to-[#EA580C] bg-clip-text text-transparent">
                  Organization?
                </span>
              </h2>

              <p className="mt-3.5 max-w-2xl text-sm leading-7 text-slate-600 sm:text-[15px]">
                Whether you need enterprise software, AI solutions, skilled
                workforce services, professional education, or strategic
                consulting, Webhead Technologies is ready to become your
                long-term technology partner.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {trustHighlights.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-slate-700"
                  >
                    <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-50 text-[9px] text-emerald-600 ring-1 ring-emerald-200">
                      <FaCheck />
                    </span>
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Action Panel */}
            <div className="relative rounded-2xl border border-slate-200/90 bg-gradient-to-b from-[#F8FAFC] to-[#EEF2F7]/70 p-6 shadow-inner lg:col-span-5">
              <div className="inline-flex rounded-md bg-[#C81E2B] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white shadow-xs">
                Priority Onboarding
              </div>

              <h3 className="font-display mt-3.5 text-lg font-bold text-slate-900">
                Start With an Architecture Review
              </h3>

              <p className="mt-1.5 text-xs leading-6 text-slate-600 sm:text-[13px]">
                Scope timelines, delivery models, or team training directly
                with our solutions leads.
              </p>

              <div className="mt-5 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() =>
                    window.dispatchEvent(new Event("open-consultation"))
                  }
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#F26522] to-[#EA580C] px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_22px_rgba(242,101,34,0.32)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(242,101,34,0.44)]"
                >
                  Schedule a Consultation
                  <FaArrowRight className="text-xs" />
                </button>

                <Link
                  to="/contact"
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0369A1] hover:text-[#0369A1]"
                >
                  <FaPhoneAlt className="text-xs text-[#F26522]" />
                  Contact Our Team
                </Link>
              </div>

              <div className="mt-4 flex items-center justify-center gap-2 border-t border-slate-200/80 pt-3.5 text-[11px] font-medium text-slate-500">
                <FaClock className="text-[#0369A1]" />
                Response within 1 business day • India &amp; GCC
              </div>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
};

export default CTA;