import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";

const toneMap = [
  {
    icon: "border-orange-300 bg-orange-50 text-[#F26522] group-hover:bg-[#F26522] group-hover:text-white",
    bar: "from-[#F26522] via-[#EA580C] to-[#C81E2B]",
    dot: "bg-[#F26522]",
  },
  {
    icon: "border-sky-300 bg-[#DFF2FF] text-[#0369A1] group-hover:bg-[#0369A1] group-hover:text-white",
    bar: "from-[#0369A1] via-sky-500 to-blue-600",
    dot: "bg-[#0369A1]",
  },
  {
    icon: "border-rose-300 bg-rose-50 text-[#C81E2B] group-hover:bg-[#C81E2B] group-hover:text-white",
    bar: "from-[#C81E2B] via-rose-500 to-[#F26522]",
    dot: "bg-[#C81E2B]",
  },
];

const IndustryCard = ({ industry, index = 0 }) => {
  const Icon = industry?.icon;
  const tone = toneMap[index % toneMap.length];
  const isFeatured = Boolean(industry?.featured || index === 0);

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.3, delay: index * 0.03, ease: "easeOut" }}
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
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors duration-200 ${tone.icon}`}
            >
              <Icon className="text-base" />
            </div>
          )}

          <h3 className="font-display text-[15px] font-bold leading-snug text-slate-900">
            {industry?.title || industry?.name}
          </h3>
        </div>

        {isFeatured && (
          <span className="shrink-0 rounded-md bg-[#C81E2B] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-white">
            Priority
          </span>
        )}
      </div>

      <div className="flex-grow px-5 py-4">
        <p className="text-[13.5px] leading-6 text-slate-600">
          {industry?.description}
        </p>
      </div>

      <div className="flex items-center justify-between border-t border-slate-200 bg-[#F8FAFC]/80 px-5 py-2.5">
        <button
          type="button"
          onClick={() => window.dispatchEvent(new Event("open-consultation"))}
          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.1em] text-[#0369A1] transition-colors group-hover:text-[#F26522]"
        >
          <span>Explore Use Cases</span>
          <FaArrowRight className="text-[10px] transition-transform duration-200 group-hover:translate-x-1" />
        </button>

        <span
          aria-hidden="true"
          className={`h-2.5 w-2.5 rounded-full ${tone.dot}`}
        />
      </div>
    </motion.article>
  );
};

export default IndustryCard;