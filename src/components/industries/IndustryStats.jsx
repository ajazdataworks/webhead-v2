import { motion } from "framer-motion";
import {
  FaProjectDiagram,
  FaBuilding,
  FaUsers,
  FaAward,
} from "react-icons/fa";

const stats = [
  {
    icon: FaProjectDiagram,
    value: "250+",
    title: "Projects Delivered",
    description:
      "Enterprise software, AI and cloud solutions successfully implemented.",
    featured: true,
    badge: "Impact",
    valueTone: "text-[#F26522]",
    iconTone:
      "border-orange-300 bg-orange-50 text-[#F26522] group-hover:border-[#F26522] group-hover:bg-[#F26522] group-hover:text-white",
    bar: "from-[#F26522] via-[#EA580C] to-[#C81E2B]",
    dot: "bg-[#F26522]",
  },
  {
    icon: FaBuilding,
    value: "18+",
    title: "Industries Served",
    description:
      "Digital transformation across multiple business sectors worldwide.",
    valueTone: "text-[#0369A1]",
    iconTone:
      "border-sky-300 bg-[#DFF2FF] text-[#0369A1] group-hover:border-[#0369A1] group-hover:bg-[#0369A1] group-hover:text-white",
    bar: "from-[#0369A1] via-sky-500 to-blue-600",
    dot: "bg-[#0369A1]",
  },
  {
    icon: FaUsers,
    value: "98%",
    title: "Client Satisfaction",
    description:
      "Long-term partnerships built on trust, innovation and measurable results.",
    valueTone: "text-[#C81E2B]",
    iconTone:
      "border-rose-300 bg-rose-50 text-[#C81E2B] group-hover:border-[#C81E2B] group-hover:bg-[#C81E2B] group-hover:text-white",
    bar: "from-[#C81E2B] via-rose-500 to-[#F26522]",
    dot: "bg-[#C81E2B]",
  },
  {
    icon: FaAward,
    value: "24×7",
    title: "Technical Support",
    description:
      "Continuous monitoring, maintenance and enterprise-grade support services.",
    valueTone: "text-emerald-700",
    iconTone:
      "border-emerald-300 bg-emerald-50 text-emerald-700 group-hover:border-emerald-600 group-hover:bg-emerald-600 group-hover:text-white",
    bar: "from-emerald-600 via-teal-500 to-[#0369A1]",
    dot: "bg-emerald-600",
  },
];

const IndustryStats = () => {
  return (
    <section className="relative overflow-hidden border-t border-slate-200/90 bg-gradient-to-b from-[#E6F0FA] via-[#F8FAFC] to-[#EEF2F7] py-10 lg:py-12">
      {/* Subtle Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-sky-200/45 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-orange-200/40 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Compact Heading */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="mx-auto mb-7 max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-300/80 bg-[#DFF2FF] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0369A1]">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#F26522]"
            />
            Business Impact
          </span>

          <h2 className="font-display mt-3 text-3xl font-extrabold leading-[1.14] tracking-[-0.025em] text-slate-900 sm:text-4xl">
            Delivering Measurable{" "}
            <span className="bg-gradient-to-r from-[#F26522] via-[#EA580C] to-[#C81E2B] bg-clip-text text-transparent">
              Results Across Industries
            </span>
          </h2>

          <p className="mt-2.5 text-sm leading-6 text-slate-600 sm:text-[15px]">
            Every engagement is focused on innovation, scalability, security, and
            long-term business value.
          </p>
        </motion.div>

        {/* Statistics Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 lg:gap-5">
          {stats.map((item, index) => {
            const Icon = item.icon;
            const isFeatured = Boolean(item.featured);

            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.3,
                  delay: index * 0.03,
                  ease: "easeOut",
                }}
                whileHover={{ y: -3 }}
                className={`group flex h-full flex-col overflow-hidden rounded-2xl border-2 bg-white shadow-[0_8px_24px_rgba(15,23,42,0.07)] transition-all duration-200 hover:shadow-[0_14px_32px_rgba(15,23,42,0.12)] ${
                  isFeatured
                    ? "border-[#C81E2B]"
                    : "border-slate-300 hover:border-[#0369A1]"
                }`}
              >
                <div className={`h-1.5 w-full bg-gradient-to-r ${item.bar}`} />

                {/* Header Strip */}
                <div className="flex items-center justify-between gap-2 border-b border-slate-200 bg-[#F8FAFC] px-4 py-3">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border text-base transition-colors duration-200 ${item.iconTone}`}
                    >
                      <Icon />
                    </div>
                    <h3 className="font-display truncate text-sm font-bold text-slate-900">
                      {item.title}
                    </h3>
                  </div>

                  {isFeatured && (
                    <span className="shrink-0 rounded-md bg-[#C81E2B] px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.12em] text-white">
                      {item.badge}
                    </span>
                  )}
                </div>

                {/* Metric Body */}
                <div className="flex flex-1 flex-col justify-between px-4 py-4">
                  <p
                    className={`font-display text-4xl font-black tracking-tight ${item.valueTone}`}
                  >
                    {item.value}
                  </p>

                  <p className="mt-2 text-xs leading-5 text-slate-600 sm:text-[13px]">
                    {item.description}
                  </p>
                </div>

                {/* Footer Strip */}
                <div className="flex items-center justify-between border-t border-slate-200 bg-[#F8FAFC]/80 px-4 py-2">
                  <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-slate-500">
                    Verified Metric
                  </span>
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 rounded-full ${item.dot}`}
                  />
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default IndustryStats;