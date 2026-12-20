import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";

const defaultTone = {
  icon: "border-sky-300 bg-[#DFF2FF] text-[#0369A1] group-hover:bg-[#0369A1] group-hover:text-white",
  bar: "from-[#0369A1] via-[#F26522] to-[#C81E2B]",
  dot: "bg-[#F26522]",
};

const DomainCard = ({
  icon,
  title,
  description,
  skills = [],
  featured = false,
  badge = "Flagship",
  tone = defaultTone,
  index = 0,
}) => {
  const IconComponent = typeof icon === "function" ? icon : null;
  const resolvedTone = { ...defaultTone, ...tone };

  return (
    <motion.article
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className={`group flex h-full flex-col overflow-hidden rounded-2xl border-2 bg-white shadow-[0_8px_24px_rgba(15,23,42,0.07)] transition-all duration-200 hover:shadow-[0_14px_32px_rgba(15,23,42,0.12)] ${
        featured
          ? "border-[#C81E2B]"
          : "border-slate-300 hover:border-[#0369A1]"
      }`}
    >
      {/* Top Accent Strip */}
      <div
        aria-hidden="true"
        className={`h-1.5 w-full bg-gradient-to-r ${resolvedTone.bar}`}
      />

      {/* Card Header */}
      <div className="flex items-center justify-between gap-3 border-b border-slate-200 bg-[#F8FAFC] px-5 py-3.5">
        <div className="flex min-w-0 items-center gap-3">
          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border text-base transition-colors duration-200 ${resolvedTone.icon}`}
          >
            {IconComponent ? <IconComponent /> : icon}
          </div>

          <h3 className="font-display text-[15px] font-bold leading-snug text-slate-900">
            {title}
          </h3>
        </div>

        {featured && (
          <span className="shrink-0 rounded-md bg-[#C81E2B] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-white">
            {badge}
          </span>
        )}
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col px-5 py-4">
        <p className="text-[13.5px] leading-6 text-slate-600">
          {description}
        </p>

        {skills.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-sky-200 bg-[#DFF2FF]/75 px-2.5 py-0.5 text-[11px] font-semibold text-[#0369A1]"
              >
                {skill}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Card Footer */}
      <div className="flex items-center justify-between border-t border-slate-200 bg-[#F8FAFC]/80 px-5 py-2.5">
        <button
          type="button"
          onClick={() => window.dispatchEvent(new Event("open-consultation"))}
          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.1em] text-[#0369A1] transition-colors group-hover:text-[#F26522]"
        >
          <span>Learn More</span>
          <FaArrowRight className="text-[10px] transition-transform duration-200 group-hover:translate-x-1" />
        </button>

        <span
          aria-hidden="true"
          data-index={index}
          className={`h-2.5 w-2.5 rounded-full transition-transform duration-200 group-hover:scale-125 ${resolvedTone.dot}`}
        />
      </div>
    </motion.article>
  );
};

export default DomainCard;