import { motion } from "framer-motion";
import {
  FaBrain,
  FaChartLine,
  FaCloud,
  FaShieldAlt,
  FaCode,
  FaBullhorn,
} from "react-icons/fa";
import Container from "../common/Container";
import DomainCard from "./DomainCard";

const domains = [
  {
    title: "Artificial Intelligence",
    icon: FaBrain,
    featured: true,
    badge: "Flagship",
    description:
      "Master AI, Machine Learning, Deep Learning, Generative AI and AI Agents to build next-generation intelligent applications.",
    skills: ["Machine Learning", "Generative AI", "LLMs", "AI Agents"],
    tone: {
      icon: "border-orange-300 bg-orange-50 text-[#F26522] group-hover:bg-[#F26522] group-hover:text-white",
      bar: "from-[#F26522] via-[#EA580C] to-[#C81E2B]",
      dot: "bg-[#F26522]",
    },
  },
  {
    title: "Data Analytics",
    icon: FaChartLine,
    description:
      "Turn raw data into business intelligence using Power BI, Tableau, SQL, Python and modern analytics tools.",
    skills: ["Power BI", "Tableau", "SQL", "Python"],
    tone: {
      icon: "border-sky-300 bg-[#DFF2FF] text-[#0369A1] group-hover:bg-[#0369A1] group-hover:text-white",
      bar: "from-[#0369A1] via-sky-500 to-blue-600",
      dot: "bg-[#0369A1]",
    },
  },
  {
    title: "Cloud Computing",
    icon: FaCloud,
    description:
      "Design, deploy and manage scalable cloud infrastructure across AWS, Azure and Google Cloud Platform.",
    skills: ["AWS", "Azure", "Google Cloud", "DevOps"],
    tone: {
      icon: "border-indigo-300 bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white",
      bar: "from-indigo-600 via-blue-500 to-sky-400",
      dot: "bg-indigo-600",
    },
  },
  {
    title: "Cyber Security",
    icon: FaShieldAlt,
    featured: true,
    badge: "High Demand",
    description:
      "Protect digital systems through ethical hacking, SOC operations, network security and cyber defense.",
    skills: ["Ethical Hacking", "SOC", "Network Security", "Digital Forensics"],
    tone: {
      icon: "border-rose-300 bg-rose-50 text-[#C81E2B] group-hover:bg-[#C81E2B] group-hover:text-white",
      bar: "from-[#C81E2B] via-rose-500 to-[#F26522]",
      dot: "bg-[#C81E2B]",
    },
  },
  {
    title: "Software Engineering",
    icon: FaCode,
    description:
      "Build enterprise-grade web, mobile and cloud applications using modern full-stack technologies.",
    skills: ["React", "Node.js", "Next.js", "React Native"],
    tone: {
      icon: "border-emerald-300 bg-emerald-50 text-emerald-700 group-hover:bg-emerald-600 group-hover:text-white",
      bar: "from-emerald-600 via-teal-500 to-[#0369A1]",
      dot: "bg-emerald-600",
    },
  },
  {
    title: "Digital Marketing",
    icon: FaBullhorn,
    description:
      "Learn performance marketing, SEO, social media, branding and analytics to drive measurable business growth.",
    skills: ["SEO", "Google Ads", "Meta Ads", "Analytics"],
    tone: {
      icon: "border-amber-300 bg-amber-50 text-amber-700 group-hover:bg-[#F26522] group-hover:text-white",
      bar: "from-[#F26522] via-amber-500 to-[#0369A1]",
      dot: "bg-[#F26522]",
    },
  },
];

const TrainingDomains = () => {
  return (
    <section
      id="training-domains"
      className="relative overflow-hidden border-t border-slate-200/90 bg-gradient-to-b from-[#EEF2F7] via-[#F8FAFC] to-[#E6F0FA] py-10 lg:py-12"
    >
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
            Learning Domains
          </span>

          <h2 className="font-display mt-3 text-3xl font-extrabold leading-[1.14] tracking-[-0.025em] text-slate-900 sm:text-4xl">
            Future-Ready{" "}
            <span className="bg-gradient-to-r from-[#F26522] via-[#EA580C] to-[#C81E2B] bg-clip-text text-transparent">
              Technology Programs
            </span>
          </h2>

          <p className="mt-2.5 text-sm leading-6 text-slate-600 sm:text-[15px]">
            Our enterprise learning ecosystem covers the most in-demand
            technologies shaping modern businesses across industries worldwide.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {domains.map((domain, index) => (
            <motion.div
              key={domain.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.3,
                delay: index * 0.03,
                ease: "easeOut",
              }}
              className="h-full"
            >
              <DomainCard
                icon={domain.icon}
                title={domain.title}
                description={domain.description}
                skills={domain.skills}
                featured={domain.featured}
                badge={domain.badge}
                tone={domain.tone}
                index={index}
              />
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default TrainingDomains;