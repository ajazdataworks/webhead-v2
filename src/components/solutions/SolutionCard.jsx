import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";

const SolutionCard = ({ solution, index = 0 }) => {
  const Icon = solution.icon;
  const isFeatured = Boolean(solution.featured);

  const iconTone =
    solution.iconTone ||
    "border-sky-300 bg-[#DFF2FF] text-[#0369A1] group-hover:border-[#F26522] group-hover:bg-[#F26522] group-hover:text-white";
  const accentBar =
    solution.accentBar || "from-[#F26522] via-[#EA580C] to-[#0369A1]";
  const dotColor = solution.dotColor || "bg-[#F26522]";

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay: index * 0.03, ease: "easeOut" }}
      whileHover={{ y: -3 }}
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border-2 bg-white shadow-[0_8px_24px_rgba(15,23,42,0.08)] transition-all duration-200 hover:shadow-[0_14px_32px_rgba(15,23,42,0.13)] ${
        isFeatured
          ? "border-[#C81E2B]"
          : "border-slate-300 hover:border-[#0369A1]"
      }`}
    >
      {/* Top Color Strip */}
      <div
        className={`h-1.5 w-full bg-gradient-to-r ${accentBar}`}
      />

      {/* Card Header */}
      <div className="flex items-center justify-between gap-3 border-b border-slate-200 bg-[#F8FAFC] px-5 py-3.5">
        <div className="flex min-w-0 items-center gap-3">
          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors duration-200 ${iconTone}`}
          >
            <Icon className="text-base" />
          </div>

          <h3 className="font-display text-[15px] font-bold leading-snug text-slate-900">
            {solution.title}
          </h3>
        </div>

        {isFeatured && (
          <span className="shrink-0 rounded-md bg-[#C81E2B] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-white">
            {solution.badge || "Flagship"}
          </span>
        )}
      </div>

      {/* Card Body */}
      <div className="flex-grow px-5 py-4">
        <p className="text-[13.5px] leading-6 text-slate-600">
          {solution.description}
        </p>
      </div>

      {/* Card Footer */}
      <div className="flex items-center justify-between border-t border-slate-200 bg-[#F8FAFC]/80 px-5 py-3">
        <button
          type="button"
          onClick={() => window.dispatchEvent(new Event("open-consultation"))}
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#0369A1] transition-colors group-hover:text-[#F26522]"
        >
          <span>Learn More</span>
          <FaArrowRight className="text-[11px] transition-transform duration-200 group-hover:translate-x-1" />
        </button>

        <span
          aria-hidden="true"
          className={`h-2.5 w-2.5 rounded-full ${dotColor}`}
        />
      </div>
    </motion.article>
  );
};

export default SolutionCard;