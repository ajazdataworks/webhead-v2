import { motion } from "framer-motion";
import {
  FaUsers,
  FaBuilding,
  FaChartLine,
  FaArrowRight,
  FaCheckCircle,
  FaShieldAlt,
} from "react-icons/fa";
import Container from "../common/Container";

const pillars = [
  {
    icon: FaUsers,
    title: "Workforce Upskilling",
    featured: true,
    badge: "Core",
    description:
      "Empower employees with future-ready technical and digital skills through customized learning journeys.",
    tone: {
      icon: "border-orange-300 bg-orange-50 text-[#F26522] group-hover:bg-[#F26522] group-hover:text-white",
      bar: "from-[#F26522] via-[#EA580C] to-[#C81E2B]",
      dot: "bg-[#F26522]",
    },
  },
  {
    icon: FaBuilding,
    title: "Enterprise Solutions",
    description:
      "Tailored corporate learning programs aligned with organizational goals, technologies and business objectives.",
    tone: {
      icon: "border-sky-300 bg-[#DFF2FF] text-[#0369A1] group-hover:bg-[#0369A1] group-hover:text-white",
      bar: "from-[#0369A1] via-sky-500 to-blue-600",
      dot: "bg-[#0369A1]",
    },
  },
  {
    icon: FaChartLine,
    title: "Business Impact",
    description:
      "Drive innovation, improve productivity and accelerate digital transformation across your organization.",
    tone: {
      icon: "border-rose-300 bg-rose-50 text-[#C81E2B] group-hover:bg-[#C81E2B] group-hover:text-white",
      bar: "from-[#C81E2B] via-rose-500 to-[#F26522]",
      dot: "bg-[#C81E2B]",
    },
  },
];

const highlights = [
  "Customized Enterprise Curriculum",
  "Leadership & Executive Workshops",
  "AI & Digital Transformation Programs",
  "On-site & Virtual Corporate Delivery",
];

const CorporateTraining = () => {
  return (
    <section className="relative overflow-hidden border-t border-slate-200/90 bg-gradient-to-b from-[#EEF2F7] via-[#F8FAFC] to-[#E6F0FA] py-10 lg:py-12">
      {/* Subtle Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-sky-200/45 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-orange-200/40 blur-3xl"
      />

      <Container className="relative z-10">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left Narrative Card */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="relative flex flex-col justify-between overflow-hidden rounded-3xl border-2 border-slate-300/90 bg-white p-6 shadow-[0_14px_36px_rgba(15,23,42,0.07)] sm:p-8 lg:col-span-6"
          >
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#0369A1] via-[#F26522] to-[#C81E2B]"
            />

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-sky-300 bg-[#DFF2FF] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0369A1]">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[#F26522]"
                  />
                  Corporate Learning
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C81E2B] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white shadow-xs">
                  <FaShieldAlt className="text-[9px]" />
                  India &amp; GCC
                </span>
              </div>

              <h2 className="font-display mt-4 text-3xl font-extrabold leading-[1.14] tracking-[-0.025em] text-slate-900 sm:text-4xl">
                Upskill Your Workforce{" "}
                <span className="bg-gradient-to-r from-[#F26522] via-[#EA580C] to-[#C81E2B] bg-clip-text text-transparent">
                  Drive Digital Transformation
                </span>
              </h2>

              <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-[15px] sm:leading-7">
                We partner with enterprises, universities, and government
                organizations to design customized workforce development programs
                that build future-ready teams equipped for emerging
                technologies.
              </p>

              {/* Highlights */}
              <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {highlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-2 text-xs font-semibold text-slate-700"
                  >
                    <FaCheckCircle className="shrink-0 text-xs text-emerald-600" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="mt-6 border-t border-slate-200 pt-5">
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() =>
                  window.dispatchEvent(new Event("open-consultation"))
                }
                className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#F26522] to-[#EA580C] px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_22px_rgba(242,101,34,0.32)] transition-all duration-200 hover:shadow-[0_12px_28px_rgba(242,101,34,0.44)]"
              >
                <span>Request Corporate Proposal</span>
                <FaArrowRight className="text-xs transition-transform duration-200 group-hover:translate-x-1" />
              </motion.button>
            </div>
          </motion.div>

          {/* Right Pillar Cards */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-6">
            {pillars.map((pillar, index) => {
              const Icon = pillar.icon;
              const isFeatured = Boolean(pillar.featured);

              return (
                <motion.article
                  key={pillar.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.3,
                    delay: index * 0.04,
                    ease: "easeOut",
                  }}
                  whileHover={{ y: -3 }}
                  className={`group flex flex-1 flex-col overflow-hidden rounded-2xl border-2 bg-white shadow-[0_8px_24px_rgba(15,23,42,0.07)] transition-all duration-200 hover:shadow-[0_14px_32px_rgba(15,23,42,0.12)] ${
                    isFeatured
                      ? "border-[#C81E2B]"
                      : "border-slate-300 hover:border-[#0369A1]"
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className={`h-1.5 w-full bg-gradient-to-r ${pillar.tone.bar}`}
                  />

                  <div className="flex items-center justify-between gap-3 border-b border-slate-200 bg-[#F8FAFC] px-5 py-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border text-base transition-colors duration-200 ${pillar.tone.icon}`}
                      >
                        <Icon />
                      </div>
                      <h3 className="font-display text-[15px] font-bold text-slate-900">
                        {pillar.title}
                      </h3>
                    </div>

                    {isFeatured && (
                      <span className="shrink-0 rounded-md bg-[#C81E2B] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-white">
                        {pillar.badge}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 items-center justify-between gap-4 px-5 py-4">
                    <p className="text-[13.5px] leading-6 text-slate-600">
                      {pillar.description}
                    </p>
                    <span
                      aria-hidden="true"
                      className={`h-2.5 w-2.5 shrink-0 rounded-full ${pillar.tone.dot}`}
                    />
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default CorporateTraining;