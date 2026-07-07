import { motion } from "framer-motion";

import {
  FaBrain,
  FaChartLine,
  FaCloud,
  FaShieldAlt,
  FaCode,
  FaBullhorn,
} from "react-icons/fa";

import DomainCard from "./DomainCard";

const domains = [
  {
    title: "Artificial Intelligence",
    icon: <FaBrain />,
    description:
      "Master AI, Machine Learning, Deep Learning, Generative AI and AI Agents to build next-generation intelligent applications.",
    skills: [
      "Machine Learning",
      "Generative AI",
      "LLMs",
      "AI Agents",
    ],
  },

  {
    title: "Data Analytics",
    icon: <FaChartLine />,
    description:
      "Turn raw data into business intelligence using Power BI, Tableau, SQL, Python and modern analytics tools.",
    skills: [
      "Power BI",
      "Tableau",
      "SQL",
      "Python",
    ],
  },

  {
    title: "Cloud Computing",
    icon: <FaCloud />,
    description:
      "Design, deploy and manage scalable cloud infrastructure across AWS, Azure and Google Cloud Platform.",
    skills: [
      "AWS",
      "Azure",
      "Google Cloud",
      "DevOps",
    ],
  },

  {
    title: "Cyber Security",
    icon: <FaShieldAlt />,
    description:
      "Protect digital systems through ethical hacking, SOC operations, network security and cyber defense.",
    skills: [
      "Ethical Hacking",
      "SOC",
      "Network Security",
      "Digital Forensics",
    ],
  },

  {
    title: "Software Engineering",
    icon: <FaCode />,
    description:
      "Build enterprise-grade web, mobile and cloud applications using modern full-stack technologies.",
    skills: [
      "React",
      "Node.js",
      "Next.js",
      "React Native",
    ],
  },

  {
    title: "Digital Marketing",
    icon: <FaBullhorn />,
    description:
      "Learn performance marketing, SEO, social media, branding and analytics to drive measurable business growth.",
    skills: [
      "SEO",
      "Google Ads",
      "Meta Ads",
      "Analytics",
    ],
  },
];

const TrainingDomains = () => {
  return (
    <section className="relative overflow-hidden bg-white py-28">

      {/* Background */}

      <div className="absolute inset-0 bg-gradient-to-b from-white via-slate-50 to-white" />

      <div className="absolute -left-20 top-0 h-80 w-80 rounded-full bg-blue-200/20 blur-[120px]" />

      <div className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-[#C8A44D]/10 blur-[120px]" />

      <div className="relative mx-auto max-w-[1450px] px-6 lg:px-10">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .7 }}
          className="mx-auto max-w-4xl text-center"
        >

          <span
            className="
              inline-flex
              rounded-full
              border
              border-blue-200
              bg-blue-50
              px-5
              py-2
              text-sm
              font-semibold
              uppercase
              tracking-[0.25em]
              text-blue-700
            "
          >
            Learning Domains
          </span>

          <h2
            className="
              mt-6
              text-5xl
              font-black
              tracking-[-0.03em]
              text-slate-900
            "
          >
            Future-Ready
            <span className="block text-blue-700">
              Technology Programs
            </span>
          </h2>

          <p
            className="
              mt-6
              text-lg
              leading-8
              text-slate-600
            "
          >
            Our enterprise learning ecosystem covers the
            most in-demand technologies shaping modern
            businesses across industries worldwide.
          </p>

        </motion.div>

        {/* Cards */}

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {domains.map((domain, index) => (

            <motion.div
              key={domain.title}
              initial={{
                opacity: 0,
                y: 40,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: .55,
                delay: index * .08,
              }}
            >

              <DomainCard
                icon={domain.icon}
                title={domain.title}
                description={domain.description}
                skills={domain.skills}
              />

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default TrainingDomains;