import { motion } from "framer-motion";
import {
  FaBrain,
  FaHeartbeat,
  FaShieldAlt,
  FaCloud,
  FaRobot,
  FaDatabase,
} from "react-icons/fa";

import ResearchCard from "./ResearchCard";

const researchAreas = [
  {
    icon: <FaBrain />,
    title: "Artificial Intelligence",
    description:
      "Developing intelligent systems, predictive analytics, autonomous decision-making and enterprise AI solutions.",
  },
  {
    icon: <FaHeartbeat />,
    title: "Healthcare AI",
    description:
      "Advancing intelligent healthcare through diagnostics, medical imaging, predictive care and clinical decision support.",
  },
  {
    icon: <FaShieldAlt />,
    title: "Cyber Security",
    description:
      "Researching secure digital ecosystems, privacy-preserving systems and intelligent threat detection.",
  },
  {
    icon: <FaCloud />,
    title: "Cloud Computing",
    description:
      "Scalable cloud architectures, distributed systems and enterprise digital transformation technologies.",
  },
  {
    icon: <FaRobot />,
    title: "Robotics & Automation",
    description:
      "Intelligent robotics, industrial automation and human-centered autonomous systems.",
  },
  {
    icon: <FaDatabase />,
    title: "Data Science",
    description:
      "Large-scale analytics, machine learning, business intelligence and data-driven innovation.",
  },
];

const ResearchAreas = () => {
  return (
    <section className="relative overflow-hidden bg-white py-28">

      {/* Background */}

      <div className="absolute inset-0 bg-gradient-to-b from-white via-blue-50/40 to-white" />

      <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-blue-200/20 blur-[120px]" />

      <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-[#C8A44D]/10 blur-[120px]" />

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
            Research Domains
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
            Driving Innovation Across
            <span className="block text-blue-700">
              Emerging Technologies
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
            Our multidisciplinary research teams explore next-generation
            technologies that address industry challenges and create
            sustainable digital transformation.
          </p>

        </motion.div>

        {/* Cards */}

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {researchAreas.map((area, index) => (

            <motion.div
              key={area.title}
              initial={{
                opacity: 0,
                y: 35,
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
              <ResearchCard
                icon={area.icon}
                title={area.title}
                description={area.description}
              />
            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default ResearchAreas;