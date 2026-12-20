import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaArrowRight, FaCheckCircle } from "react-icons/fa";
import Container from "../common/Container";
import solutionsData from "./solutionsData";

const toneCycle = [
  {
    bar: "from-[#0369A1] via-sky-500 to-blue-600",
    icon: "border-sky-300 bg-[#DFF2FF] text-[#0369A1] group-hover:bg-[#0369A1] group-hover:text-white",
    dot: "bg-[#0369A1]",
  },
  {
    bar: "from-[#F26522] via-[#EA580C] to-[#C81E2B]",
    icon: "border-orange-300 bg-orange-50 text-[#F26522] group-hover:bg-[#F26522] group-hover:text-white",
    dot: "bg-[#F26522]",
  },
  {
    bar: "from-[#C81E2B] via-rose-500 to-[#F26522]",
    icon: "border-rose-300 bg-rose-50 text-[#C81E2B] group-hover:bg-[#C81E2B] group-hover:text-white",
    dot: "bg-[#C81E2B]",
  },
];

const SolutionsGrid = ({ items = solutionsData }) => {
  const list = Array.isArray(items) ? items : [];

  return (
    <section
      id="solutions-grid"
      className="relative overflow-hidden border-t border-slate-200/90 bg-gradient-to-b from-[#EEF2F7] via-[#F8FAFC] to-[#E6F0FA] py-12 lg:py-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-12 h-72 w-72 rounded-full bg-sky-200/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-12 h-72 w-72 rounded-full bg-orange-200/35 blur-3xl"
      />

      <Container className="relative z-10">
        <div className="mx-auto mb-8 max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-300 bg-[#DFF2FF] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0369A1]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F26522]" />
            Core Capabilities
          </span>

          <h2 className="font-display mt-3 text-3xl font-extrabold tracking-[-0.025em] text-slate-900 sm:text-4xl">
            End-to-End{" "}
            <span className="bg-gradient-to-r from-[#F26522] via-[#EA580C] to-[#C81E2B] bg-clip-text text-transparent">
              Solution Architecture
            </span>
          </h2>

          <p className="mt-2.5 text-sm leading-6 text-slate-600 sm:text-[15px]">
            Modular enterprise platforms, cloud engineering, security controls,
            and AI workflows designed for production scale.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {list.map((item, index) => {
            const Icon = item?.icon;
            const tone = toneCycle[index % toneCycle.length];
            const isFeatured = Boolean(item?.featured || index === 0);
            const target = item?.to || item?.path || "/contact";

            return (
              <motion.article
                key={item?.id || item?.title || index}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.3, delay: index * 0.03 }}
                whileHover={{ y: -3 }}
                className={`group flex h-full flex-col overflow-hidden rounded-2xl border-2 bg-white shadow-[0_8px_24px_rgba(15,23,42,0.07)] transition-all duration-200 hover:shadow-[0_14px_32px_rgba(15,23,42,0.12)] ${
                  isFeatured
                    ? "border-[#C81E2B]"
                    : "border-slate-300 hover:border-[#0369A1]"
                }`}
              >
                <div className={`h-1.5 w-full bg-gradient-to-r ${tone.bar}`} />

                <div className="flex items-center justify-between gap-3 border-b border-slate-200 bg-[#F8FAFC] px-5 py-3.5">
                  <div className="flex min-w-0 items-center gap-3">
                    {Icon && (
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border text-base transition-colors duration-200 ${tone.icon}`}
                      >
                        <Icon />
                      </div>
                    )}
                    <h3 className="font-display truncate text-[15px] font-bold text-slate-900">
                      {item?.title || item?.name}
                    </h3>
                  </div>

                  {isFeatured && (
                    <span className="shrink-0 rounded-md bg-[#C81E2B] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-white">
                      Flagship
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col px-5 py-4">
                  <p className="text-[13.5px] leading-6 text-slate-600">
                    {item?.description}
                  </p>

                  {Array.isArray(item?.highlights) && item.highlights.length > 0 && (
                    <ul className="mt-3.5 space-y-1.5 border-t border-slate-200/80 pt-3 text-xs font-medium text-slate-700">
                      {item.highlights.slice(0, 3).map((point) => (
                        <li key={point} className="flex items-center gap-2">
                          <FaCheckCircle className="shrink-0 text-[11px] text-emerald-600" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="flex items-center justify-between border-t border-slate-200 bg-[#F8FAFC]/80 px-5 py-2.5">
                  <Link
                    to={target}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.1em] text-[#0369A1] transition-colors group-hover:text-[#F26522]"
                  >
                    <span>Learn More</span>
                    <FaArrowRight className="text-[10px] transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                  <span
                    aria-hidden="true"
                    className={`h-2.5 w-2.5 rounded-full ${tone.dot}`}
                  />
                </div>
              </motion.article>
            );
          })}
        </div>
      </Container>
    </section>
  );
};

export default SolutionsGrid;