import { motion } from "framer-motion";

const stats = [
  { value: "250", suffix: "+", label: "Enterprise Clients", color: "text-[#F26522]" },
  { value: "15", suffix: "+", label: "Years of Excellence", color: "text-[#0369A1]" },
  { value: "500", suffix: "+", label: "Projects Delivered", color: "text-[#C81E2B]" },
  { value: "10K", suffix: "+", label: "Professionals Trained", color: "text-emerald-600" },
];

const HeroStats = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="relative mt-8"
    >
      <div className="relative overflow-hidden rounded-2xl border border-slate-300/90 bg-white shadow-[0_14px_34px_rgba(15,23,42,0.08)]">
        <div className="h-[3px] w-full bg-gradient-to-r from-[#F26522] via-[#0369A1] to-[#C81E2B]" />

        <div className="grid grid-cols-2 divide-y divide-slate-200 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
          {stats.map((item) => (
            <div
              key={item.label}
              className="px-5 py-5 text-center transition-colors duration-200 hover:bg-slate-50 sm:py-6"
            >
              <p className="font-display text-3xl font-extrabold tracking-tight tabular-nums text-slate-900 sm:text-4xl">
                {item.value}
                <span className={item.color}>{item.suffix}</span>
              </p>

              <p className="mt-1.5 text-xs font-semibold tracking-wide text-slate-600 sm:text-[13px]">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default HeroStats;