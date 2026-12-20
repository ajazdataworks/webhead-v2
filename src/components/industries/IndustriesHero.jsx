import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaArrowRight, FaGlobeAsia } from "react-icons/fa";
import Container from "../common/Container";

const sectors = [
  "BFSI & FinTech",
  "Healthcare",
  "Retail & E-Commerce",
  "Manufacturing",
  "Public Sector",
];

const IndustriesHero = () => {
  return (
    <section className="relative overflow-hidden border-b border-slate-200/90 bg-gradient-to-br from-[#E3F1FF] via-[#F8FAFC] to-[#FFF3EB] pt-28 pb-8 sm:pt-32 lg:pt-36 lg:pb-10">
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
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="relative mx-auto grid max-w-6xl grid-cols-1 overflow-hidden rounded-3xl border-2 border-slate-300/90 bg-white/95 shadow-[0_16px_42px_rgba(15,23,42,0.08)] lg:grid-cols-12 lg:items-stretch"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-20 h-1.5 bg-gradient-to-r from-[#0369A1] via-[#F26522] to-[#C81E2B]"
          />

          {/* LEFT: Text Container */}
          <div className="flex flex-col justify-center px-6 py-7 text-left sm:px-9 lg:col-span-7 lg:py-9">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-sky-300 bg-[#DFF2FF] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0369A1]">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#F26522]"
                />
                Industries We Serve
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C81E2B] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white shadow-xs">
                <FaGlobeAsia className="text-[9px]" />
                India &amp; GCC Markets
              </span>
            </div>

            <h1 className="font-display mt-3.5 text-3xl font-extrabold leading-[1.12] tracking-[-0.03em] text-slate-900 sm:text-4xl lg:text-[44px]">
              Domain-Focused{" "}
              <span className="bg-gradient-to-r from-[#F26522] via-[#EA580C] to-[#C81E2B] bg-clip-text text-transparent">
                Industry Solutions
              </span>
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:text-[15px] sm:leading-7">
              Tailored AI, cloud engineering, cybersecurity, and workforce
              programs built around the regulatory and operational realities of
              each sector.
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-1.5">
              {sectors.map((sector) => (
                <span
                  key={sector}
                  className="rounded-full border border-slate-200 bg-[#F8FAFC] px-3 py-1 text-xs font-semibold text-slate-700"
                >
                  {sector}
                </span>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  window.dispatchEvent(new Event("open-consultation"))
                }
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F26522] to-[#EA580C] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(242,101,34,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_26px_rgba(242,101,34,0.42)]"
              >
                Discuss Your Sector
                <FaArrowRight className="text-xs" />
              </button>

              <Link
                to="/solutions"
                className="inline-flex items-center gap-2 rounded-full border-2 border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0369A1] hover:text-[#0369A1]"
              >
                Explore Capabilities
              </Link>
            </div>
          </div>

          {/* RIGHT: Flush Industry Image */}
          <div className="relative min-h-[260px] border-t-2 border-slate-300/80 bg-slate-900 lg:col-span-5 lg:min-h-full lg:border-t-0 lg:border-l-2">
            <img
              src="/portraits/Industry.jpg"
              alt="Enterprise industries and technology operations at Webhead Technologies"
              loading="eager"
              className="h-full w-full object-cover object-center"
            />
          </div>
        </motion.div>
      </Container>
    </section>
  );
};

export default IndustriesHero;