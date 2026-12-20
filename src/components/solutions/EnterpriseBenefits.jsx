import { motion } from "framer-motion";
import {
  FaShieldAlt,
  FaGlobeAsia,
  FaUsers,
  FaHandshake,
  FaCheckCircle,
} from "react-icons/fa";
import { FaArrowTrendUp, FaClock } from "react-icons/fa6";

import Container from "../common/Container";

const benefits = [
  {
    icon: FaArrowTrendUp,
    title: "Accelerated Growth",
    description:
      "Leverage modern technology to improve efficiency, productivity and business performance.",
    featured: true,
    badge: "Impact",
    iconTone:
      "border-orange-300 bg-orange-50 text-[#F26522] group-hover:border-[#F26522] group-hover:bg-[#F26522] group-hover:text-white",
    accentBar: "from-[#F26522] via-[#EA580C] to-[#C81E2B]",
    dotColor: "bg-[#F26522]",
    metric: "ROI Focused",
  },
  {
    icon: FaShieldAlt,
    title: "Enterprise Security",
    description:
      "Secure, scalable and compliant solutions built using industry best practices.",
    iconTone:
      "border-rose-300 bg-rose-50 text-[#C81E2B] group-hover:border-[#C81E2B] group-hover:bg-[#C81E2B] group-hover:text-white",
    accentBar: "from-[#C81E2B] via-rose-500 to-[#F26522]",
    dotColor: "bg-[#C81E2B]",
    metric: "Zero-Trust Ready",
  },
  {
    icon: FaClock,
    title: "Faster Delivery",
    description:
      "Reduce implementation time through agile development and proven delivery methodologies.",
    iconTone:
      "border-sky-300 bg-[#DFF2FF] text-[#0369A1] group-hover:border-[#0369A1] group-hover:bg-[#0369A1] group-hover:text-white",
    accentBar: "from-[#0369A1] via-sky-500 to-blue-600",
    dotColor: "bg-[#0369A1]",
    metric: "Agile Execution",
  },
  {
    icon: FaUsers,
    title: "Expert Professionals",
    description:
      "A multidisciplinary team delivering software engineering, consulting and workforce solutions.",
    iconTone:
      "border-indigo-300 bg-indigo-50 text-indigo-600 group-hover:border-indigo-600 group-hover:bg-indigo-600 group-hover:text-white",
    accentBar: "from-indigo-600 via-blue-500 to-sky-400",
    dotColor: "bg-indigo-600",
    metric: "Cross-Functional",
  },
  {
    icon: FaGlobeAsia,
    title: "India & GCC Presence",
    description:
      "Supporting organizations across India and GCC with regional expertise and global standards.",
    iconTone:
      "border-emerald-300 bg-emerald-50 text-emerald-700 group-hover:border-emerald-600 group-hover:bg-emerald-600 group-hover:text-white",
    accentBar: "from-emerald-600 via-teal-500 to-[#0369A1]",
    dotColor: "bg-emerald-600",
    metric: "Regional Scale",
  },
  {
    icon: FaHandshake,
    title: "Long-Term Partnership",
    description:
      "Building trusted relationships focused on continuous innovation and sustainable success.",
    iconTone:
      "border-amber-300 bg-amber-50 text-amber-700 group-hover:border-[#F26522] group-hover:bg-[#F26522] group-hover:text-white",
    accentBar: "from-[#F26522] via-amber-500 to-[#0369A1]",
    dotColor: "bg-[#F26522]",
    metric: "Ongoing Support",
  },
];

const EnterpriseBenefits = () => {
  return (
    <section className="relative overflow-hidden border-t border-slate-200/90 bg-gradient-to-b from-[#EEF2F7] via-[#F8FAFC] to-[#E6F0FA] py-10 lg:py-12">
      {/* Subtle Ambient Accents */}
      <div className="pointer-events-none absolute -left-24 top-12 h-72 w-72 rounded-full bg-sky-200/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-12 h-72 w-72 rounded-full bg-orange-200/35 blur-3xl" />

      <Container className="relative z-10">
        {/* Compact Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-300/80 bg-[#DFF2FF] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0369A1]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F26522]" />
            Enterprise Benefits
          </span>

          <h2 className="font-display mt-3 text-3xl font-extrabold leading-[1.14] tracking-[-0.025em] text-slate-900 sm:text-4xl">
            Delivering Measurable{" "}
            <span className="bg-gradient-to-r from-[#F26522] to-[#EA580C] bg-clip-text text-transparent">
              Business Value
            </span>
          </h2>

          <p className="mt-2.5 text-sm leading-6 text-slate-600 sm:text-[15px]">
            Every engagement is designed to create long-term value through
            technology, innovation, skilled workforce, and strategic consulting.
          </p>
        </motion.div>

        {/* Compact Hairline Divider */}
        <div className="my-6 flex items-center justify-center gap-3">
          <span className="h-px w-20 bg-slate-300" />
          <span className="h-2 w-2 rounded-full bg-[#F26522]" />
          <span className="h-px w-20 bg-slate-300" />
        </div>

        {/* 3x2 Structured Benefit Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            const isFeatured = Boolean(benefit.featured);

            return (
              <motion.article
                key={benefit.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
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
                {/* Top Accent Strip */}
                <div
                  className={`h-1.5 w-full bg-gradient-to-r ${benefit.accentBar}`}
                />

                {/* Header Row */}
                <div className="flex items-center justify-between gap-3 border-b border-slate-200 bg-[#F8FAFC] px-5 py-3.5">
                  <div className="flex min-w-0 items-center gap-3">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors duration-200 ${benefit.iconTone}`}
                    >
                      <Icon className="text-base" />
                    </div>

                    <h3 className="font-display text-[15px] font-bold leading-snug text-slate-900">
                      {benefit.title}
                    </h3>
                  </div>

                  {isFeatured && (
                    <span className="shrink-0 rounded-md bg-[#C81E2B] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-white">
                      {benefit.badge}
                    </span>
                  )}
                </div>

                {/* Body */}
                <div className="flex-grow px-5 py-4">
                  <p className="text-[13.5px] leading-6 text-slate-600">
                    {benefit.description}
                  </p>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between border-t border-slate-200 bg-[#F8FAFC]/80 px-5 py-2.5">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-700">
                    <FaCheckCircle className="text-xs text-emerald-600" />
                    {benefit.metric}
                  </span>

                  <span
                    aria-hidden="true"
                    className={`h-2.5 w-2.5 rounded-full ${benefit.dotColor}`}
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

export default EnterpriseBenefits;