import { motion } from "framer-motion";
import {
  FaLaptop,
  FaBuilding,
  FaUsers,
  FaGlobe,
  FaCheckCircle,
} from "react-icons/fa";
import Container from "../common/Container";

const models = [
  {
    icon: FaLaptop,
    title: "Live Online",
    featured: true,
    badge: "Most Flexible",
    description:
      "Interactive instructor-led virtual classrooms with real-time collaboration and hands-on labs.",
    features: [
      "Live Sessions",
      "Recorded Classes",
      "Hands-on Labs",
      "Mentor Support",
    ],
    tone: {
      icon: "border-orange-300 bg-orange-50 text-[#F26522] group-hover:bg-[#F26522] group-hover:text-white",
      bar: "from-[#F26522] via-[#EA580C] to-[#C81E2B]",
      dot: "bg-[#F26522]",
    },
  },
  {
    icon: FaBuilding,
    title: "Classroom Training",
    description:
      "Immersive in-person learning with modern labs, practical workshops and collaborative projects.",
    features: [
      "Smart Classrooms",
      "Lab Access",
      "Group Projects",
      "Face-to-Face Mentoring",
    ],
    tone: {
      icon: "border-sky-300 bg-[#DFF2FF] text-[#0369A1] group-hover:bg-[#0369A1] group-hover:text-white",
      bar: "from-[#0369A1] via-sky-500 to-blue-600",
      dot: "bg-[#0369A1]",
    },
  },
  {
    icon: FaGlobe,
    title: "Hybrid Learning",
    description:
      "Combine online flexibility with classroom engagement for maximum learning efficiency.",
    features: [
      "Flexible Schedule",
      "Remote Learning",
      "Campus Workshops",
      "Project Reviews",
    ],
    tone: {
      icon: "border-rose-300 bg-rose-50 text-[#C81E2B] group-hover:bg-[#C81E2B] group-hover:text-white",
      bar: "from-[#C81E2B] via-rose-500 to-[#F26522]",
      dot: "bg-[#C81E2B]",
    },
  },
  {
    icon: FaUsers,
    title: "Corporate Training",
    description:
      "Customized workforce development programs aligned with organizational objectives and technologies.",
    features: [
      "Custom Curriculum",
      "Leadership Programs",
      "Enterprise Workshops",
      "Skill Assessment",
    ],
    tone: {
      icon: "border-emerald-300 bg-emerald-50 text-emerald-700 group-hover:bg-emerald-600 group-hover:text-white",
      bar: "from-emerald-600 via-teal-500 to-[#0369A1]",
      dot: "bg-emerald-600",
    },
  },
];

const DeliveryModels = () => {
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

      <Container className="relative z-10">
        {/* Heading */}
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
            Delivery Models
          </span>

          <h2 className="font-display mt-3 text-3xl font-extrabold leading-[1.14] tracking-[-0.025em] text-slate-900 sm:text-4xl">
            Learn{" "}
            <span className="bg-gradient-to-r from-[#F26522] via-[#EA580C] to-[#C81E2B] bg-clip-text text-transparent">
              Anytime, Anywhere
            </span>
          </h2>

          <p className="mt-2.5 text-sm leading-6 text-slate-600 sm:text-[15px]">
            Flexible learning experiences designed for students, professionals,
            and enterprises with multiple delivery models tailored to every
            learning need.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 lg:gap-5">
          {models.map((model, index) => {
            const Icon = model.icon;
            const isFeatured = Boolean(model.featured);

            return (
              <motion.article
                key={model.title}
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
                <div
                  aria-hidden="true"
                  className={`h-1.5 w-full bg-gradient-to-r ${model.tone.bar}`}
                />

                {/* Card Header */}
                <div className="flex items-center justify-between gap-2 border-b border-slate-200 bg-[#F8FAFC] px-4 py-3">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border text-base transition-colors duration-200 ${model.tone.icon}`}
                    >
                      <Icon />
                    </div>
                    <h3 className="font-display truncate text-sm font-bold text-slate-900">
                      {model.title}
                    </h3>
                  </div>

                  {isFeatured && (
                    <span className="shrink-0 rounded-md bg-[#C81E2B] px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.12em] text-white">
                      {model.badge}
                    </span>
                  )}
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col px-4 py-4">
                  <p className="text-[13px] leading-5 text-slate-600">
                    {model.description}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-slate-200/80 pt-3">
                    {model.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-2 text-xs font-medium text-slate-700"
                      >
                        <FaCheckCircle className="shrink-0 text-[11px] text-emerald-600" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Footer */}
                <div className="flex items-center justify-between border-t border-slate-200 bg-[#F8FAFC]/80 px-4 py-2">
                  <button
                    type="button"
                    onClick={() =>
                      window.dispatchEvent(new Event("open-consultation"))
                    }
                    className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#0369A1] transition-colors group-hover:text-[#F26522]"
                  >
                    Select Format
                  </button>
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 rounded-full ${model.tone.dot}`}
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

export default DeliveryModels;