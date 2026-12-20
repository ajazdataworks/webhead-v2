import { motion } from "framer-motion";
import {
  FaBrain,
  FaCloud,
  FaShieldAlt,
  FaGraduationCap,
  FaChartLine,
} from "react-icons/fa";

const expertise = [
  {
    icon: FaBrain,
    title: "Artificial Intelligence",
    card: "border-orange-200/90 bg-orange-50/60 hover:border-[#F26522]/60",
    badge: "bg-white text-[#F26522] border-orange-200 group-hover:bg-[#F26522] group-hover:text-white",
  },
  {
    icon: FaCloud,
    title: "Cloud Computing",
    card: "border-sky-200/90 bg-sky-50/60 hover:border-[#0369A1]/60",
    badge: "bg-white text-[#0369A1] border-sky-200 group-hover:bg-[#0369A1] group-hover:text-white",
  },
  {
    icon: FaShieldAlt,
    title: "Cyber Security",
    card: "border-rose-200/90 bg-rose-50/60 hover:border-[#C81E2B]/60",
    badge: "bg-white text-[#C81E2B] border-rose-200 group-hover:bg-[#C81E2B] group-hover:text-white",
  },
  {
    icon: FaGraduationCap,
    title: "Professional Education",
    card: "border-emerald-200/90 bg-emerald-50/60 hover:border-emerald-500/60",
    badge: "bg-white text-emerald-600 border-emerald-200 group-hover:bg-emerald-600 group-hover:text-white",
  },
  {
    icon: FaChartLine,
    title: "Business Consulting",
    card: "border-indigo-200/90 bg-indigo-50/60 hover:border-indigo-500/60",
    badge: "bg-white text-indigo-600 border-indigo-200 group-hover:bg-indigo-600 group-hover:text-white",
  },
];

const TrustBar = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="relative mt-5"
    >
      <div className="relative overflow-hidden rounded-2xl border border-slate-300/90 bg-white px-5 py-6 shadow-[0_14px_34px_rgba(15,23,42,0.08)] sm:px-7">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-300/80 bg-[#DFF2FF] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0369A1]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F26522]" />
            Our Core Expertise
          </span>

          <h3 className="font-display mt-3 text-xl font-bold tracking-[-0.02em] text-slate-900 sm:text-2xl">
            Enterprise Capabilities
          </h3>

          <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
            Delivering enterprise technology, AI innovation, and strategic
            transformation across industries.
          </p>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {expertise.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className={`group flex items-center gap-3 rounded-xl border px-3.5 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:shadow-md ${item.card}`}
              >
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border text-sm shadow-2xs transition-colors duration-200 ${item.badge}`}
                >
                  <Icon />
                </span>

                <span className="font-display text-xs font-bold leading-snug text-slate-800 sm:text-[13px]">
                  {item.title}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
};

export default TrustBar;