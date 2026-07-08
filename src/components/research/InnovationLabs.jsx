import { motion } from "framer-motion";
import {
  FaBrain,
  FaHeartbeat,
  FaCloud,
  FaRobot,
  FaShieldAlt,
  FaDatabase,
} from "react-icons/fa";

const labs = [
  {
    icon: <FaBrain />,
    title: "AI Innovation Lab",
    description:
      "Designing intelligent systems, Generative AI solutions and enterprise automation platforms.",
  },
  {
    icon: <FaHeartbeat />,
    title: "Healthcare AI Lab",
    description:
      "Researching clinical intelligence, diagnostics, medical imaging and digital healthcare.",
  },
  {
    icon: <FaRobot />,
    title: "Robotics Lab",
    description:
      "Developing autonomous systems, industrial robotics and intelligent automation.",
  },
  {
    icon: <FaCloud />,
    title: "Cloud Innovation Lab",
    description:
      "Building scalable cloud-native applications and enterprise digital infrastructure.",
  },
  {
    icon: <FaShieldAlt />,
    title: "Cyber Security Lab",
    description:
      "Advancing secure architectures, cyber resilience and intelligent threat detection.",
  },
  {
    icon: <FaDatabase />,
    title: "Data Science Lab",
    description:
      "Transforming complex data into actionable business intelligence through AI and analytics.",
  },
];

const InnovationLabs = () => {
  return (
    <section className="relative overflow-hidden bg-slate-950 py-28">

      {/* Background */}

      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900" />

      <div className="absolute -left-24 top-0 h-96 w-96 rounded-full bg-blue-600/20 blur-[150px]" />

      <div className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-[#C8A44D]/10 blur-[140px]" />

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
              border-[#C8A44D]/30
              bg-[#C8A44D]/10
              px-5
              py-2
              text-sm
              font-semibold
              uppercase
              tracking-[0.25em]
              text-[#F6D87A]
            "
          >
            Innovation Labs
          </span>

          <h2
            className="
              mt-6
              text-5xl
              font-black
              tracking-[-0.03em]
              text-white
            "
          >
            Building the Future
            <span className="block text-blue-300">
              Through Advanced Research
            </span>
          </h2>

          <p
            className="
              mt-6
              text-lg
              leading-8
              text-slate-300
            "
          >
            Our specialized innovation labs bridge academic research
            and industry challenges to deliver impactful technologies.
          </p>

        </motion.div>

        {/* Labs */}

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {labs.map((lab, index) => (

            <motion.div
              key={lab.title}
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
              whileHover={{
                y: -12,
              }}
              className="group"
            >

              <div
                className="
                  relative
                  h-full
                  overflow-hidden
                  rounded-[32px]
                  border
                  border-white/10
                  bg-white/5
                  p-8
                  backdrop-blur-xl
                  transition-all
                  duration-300
                  hover:border-blue-400/40
                  hover:bg-white/10
                "
              >

                {/* Top Accent */}

                <div
                  className="
                    absolute
                    left-8
                    top-0
                    h-1
                    w-16
                    rounded-full
                    bg-gradient-to-r
                    from-[#1D4ED8]
                    to-[#C8A44D]
                    transition-all
                    duration-300
                    group-hover:w-28
                  "
                />

                {/* Glow */}

                <div
                  className="
                    absolute
                    -right-12
                    -top-12
                    h-32
                    w-32
                    rounded-full
                    bg-blue-500/20
                    blur-3xl
                    opacity-0
                    transition-all
                    duration-500
                    group-hover:opacity-100
                  "
                />

                {/* Icon */}

                <div
                  className="
                    relative
                    mb-8
                    flex
                    h-20
                    w-20
                    items-center
                    justify-center
                    rounded-3xl
                    bg-gradient-to-br
                    from-blue-600
                    to-blue-800
                    text-4xl
                    text-white
                    transition-all
                    duration-300
                    group-hover:scale-110
                  "
                >
                  {lab.icon}
                </div>

                <h3
                  className="
                    text-2xl
                    font-bold
                    text-white
                  "
                >
                  {lab.title}
                </h3>

                <p
                  className="
                    mt-5
                    text-[16px]
                    leading-8
                    text-slate-300
                  "
                >
                  {lab.description}
                </p>

                {/* Bottom Badge */}

                <div
                  className="
                    mt-8
                    inline-flex
                    rounded-full
                    border
                    border-blue-400/30
                    bg-blue-500/10
                    px-4
                    py-2
                    text-sm
                    font-semibold
                    text-blue-300
                  "
                >
                  Research Facility
                </div>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default InnovationLabs;