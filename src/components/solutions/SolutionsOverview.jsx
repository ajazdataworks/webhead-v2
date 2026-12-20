import { motion } from "framer-motion";
import {
  FaCode,
  FaBrain,
  FaCloud,
  FaShieldAlt,
  FaChartLine,
  FaUsersCog,
} from "react-icons/fa";
import Container from "../common/Container";

const deliverables = [
  {
    title: "Enterprise Software Development",
    desc: "Custom ERP, CRM, and mission-critical platforms.",
    icon: FaCode,
    tone: "text-[#0369A1] border-sky-200 group-hover:bg-[#0369A1]",
  },
  {
    title: "AI & Intelligent Automation",
    desc: "Copilots, predictive analytics, and workflow automation.",
    icon: FaBrain,
    tone: "text-[#F26522] border-orange-200 group-hover:bg-[#F26522]",
  },
  {
    title: "Cloud & Digital Infrastructure",
    desc: "Resilient multi-cloud, DevOps, and modernization.",
    icon: FaCloud,
    tone: "text-indigo-600 border-indigo-200 group-hover:bg-indigo-600",
  },
  {
    title: "Cybersecurity Solutions",
    desc: "Zero-trust architecture, audits, and threat defense.",
    icon: FaShieldAlt,
    tone: "text-[#C81E2B] border-rose-200 group-hover:bg-[#C81E2B]",
  },
  {
    title: "Business Consulting",
    desc: "Roadmaps, operating models, and ROI governance.",
    icon: FaChartLine,
    tone: "text-emerald-700 border-emerald-200 group-hover:bg-emerald-600",
  },
  {
    title: "Workforce Development",
    desc: "Role-based upskilling and engineering readiness.",
    icon: FaUsersCog,
    tone: "text-amber-700 border-amber-200 group-hover:bg-amber-600",
  },
];

const SolutionsOverview = () => {
  return (
    <section className="relative overflow-hidden border-t border-slate-200/90 bg-gradient-to-b from-[#EEF2F7] via-[#F8FAFC] to-[#E6F0FA] py-10 lg:py-12">
      {/* Subtle Ambient Accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-sky-200/45 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-orange-200/40 blur-3xl"
      />

      <Container className="relative z-10">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-300/80 bg-[#DFF2FF] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0369A1]">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#F26522]"
            />
            Enterprise Technology Solutions
          </span>

          <h2 className="font-display mt-3 text-3xl font-extrabold leading-[1.14] tracking-[-0.025em] text-slate-900 sm:text-4xl">
            Transforming Businesses Through{" "}
            <span className="bg-gradient-to-r from-[#F26522] to-[#EA580C] bg-clip-text text-transparent">
              Innovation &amp; Technology
            </span>
          </h2>

          <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-[15px] sm:leading-7">
            Webhead Technologies delivers future-ready enterprise solutions that
            combine artificial intelligence, cloud computing, enterprise software,
            cybersecurity, and workforce excellence to help organizations
            innovate, grow, and remain competitive in the digital era.
          </p>
        </motion.div>

        {/* Compact Hairline Divider */}
        <div
          aria-hidden="true"
          className="my-6 flex items-center justify-center gap-3"
        >
          <span className="h-px w-20 bg-slate-300" />
          <span className="h-2 w-2 rounded-full bg-[#F26522]" />
          <span className="h-px w-20 bg-slate-300" />
        </div>

        {/* Split Overview Grid */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left Narrative Card */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="flex flex-col justify-center rounded-2xl border-2 border-slate-300 bg-white p-6 shadow-[0_12px_32px_rgba(15,23,42,0.06)] sm:p-7 lg:col-span-5"
          >
            <span className="inline-flex w-fit items-center rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#F26522]">
              Outcome-First Architecture
            </span>

            <h3 className="font-display mt-3.5 text-2xl font-bold leading-snug tracking-tight text-slate-900">
              Building Technology That Creates Business Value
            </h3>

            <p className="mt-3 text-sm leading-7 text-slate-600">
              We believe technology should solve real business challenges—not add
              complexity. Every solution we design focuses on improving
              operational efficiency, accelerating digital transformation, and
              creating measurable business outcomes.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3 border-t border-slate-200 pt-5">
              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3">
                <p className="font-display text-lg font-extrabold text-[#0369A1]">
                  India &amp; GCC
                </p>
                <p className="text-[11px] font-medium text-slate-500">
                  Regional Delivery
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3">
                <p className="font-display text-lg font-extrabold text-[#F26522]">
                  End-to-End
                </p>
                <p className="text-[11px] font-medium text-slate-500">
                  Strategy to Scale
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Deliverables Matrix */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="relative overflow-hidden rounded-2xl border-2 border-slate-300 bg-white p-6 shadow-[0_12px_32px_rgba(15,23,42,0.06)] sm:p-7 lg:col-span-7"
          >
            {/* Top Accent + Ribbon */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#F26522] via-[#0369A1] to-[#C81E2B]"
            />
            <div className="absolute right-6 top-0 rounded-b-lg bg-[#C81E2B] px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white shadow-xs">
              Core Scope
            </div>

            <h4 className="font-display text-xl font-bold text-slate-900">
              What We Deliver
            </h4>
            <p className="mt-1 text-xs text-slate-500 sm:text-sm">
              Modular capabilities tailored for enterprise reliability and speed.
            </p>

            <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {deliverables.map((item) => {
                const Icon = item.icon;
                return (
                  <li
                    key={item.title}
                    className="group flex items-start gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F26522]/60 hover:bg-white hover:shadow-xs"
                  >
                    <span
                      className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border bg-white text-sm shadow-xs transition-colors group-hover:border-transparent group-hover:text-white ${item.tone}`}
                    >
                      <Icon />
                    </span>

                    <div className="min-w-0">
                      <p className="font-display text-sm font-bold text-slate-900">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-xs leading-5 text-slate-600">
                        {item.desc}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

export default SolutionsOverview;