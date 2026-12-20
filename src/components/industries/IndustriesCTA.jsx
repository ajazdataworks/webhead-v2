import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaArrowRight, FaPhoneAlt, FaShieldAlt } from "react-icons/fa";

const IndustriesCTA = () => {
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

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="relative overflow-hidden rounded-3xl border-2 border-slate-300/90 bg-white px-6 py-7 shadow-[0_16px_42px_rgba(15,23,42,0.08)] sm:px-9 lg:px-10 lg:py-8"
        >
          {/* Top Tri-Color Bar */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#0369A1] via-[#F26522] to-[#C81E2B]"
          />

          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center lg:gap-8">
            {/* Left Copy */}
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-sky-300 bg-[#DFF2FF] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0369A1]">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[#F26522]"
                  />
                  Start Your Digital Transformation
                </span>

                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C81E2B] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white shadow-xs">
                  <FaShieldAlt className="text-[9px]" />
                  India &amp; GCC
                </span>
              </div>

              <h2 className="font-display mt-3.5 text-3xl font-extrabold leading-[1.14] tracking-[-0.025em] text-slate-900 sm:text-4xl">
                Ready to Transform{" "}
                <span className="bg-gradient-to-r from-[#F26522] via-[#EA580C] to-[#C81E2B] bg-clip-text text-transparent">
                  Your Industry?
                </span>
              </h2>

              <p className="mt-2.5 text-sm leading-6 text-slate-600 sm:text-[15px] sm:leading-7">
                Partner with Webhead Technologies to build secure, scalable, and
                AI-powered digital solutions tailored to your industry&apos;s
                unique challenges and future growth.
              </p>
            </div>

            {/* Right Actions */}
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row lg:flex-col lg:items-stretch">
              <button
                type="button"
                onClick={() =>
                  window.dispatchEvent(new Event("open-consultation"))
                }
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#F26522] to-[#EA580C] px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_22px_rgba(242,101,34,0.32)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(242,101,34,0.44)]"
              >
                <span>Schedule Consultation</span>
                <FaArrowRight className="text-xs" />
              </button>

              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2.5 rounded-full border-2 border-slate-300 bg-[#F8FAFC] px-6 py-3 text-sm font-semibold text-slate-800 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0369A1] hover:bg-white hover:text-[#0369A1]"
              >
                <FaPhoneAlt className="text-xs text-[#0369A1]" />
                <span>Contact Our Experts</span>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default IndustriesCTA;