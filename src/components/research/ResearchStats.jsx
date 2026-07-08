import { motion } from "framer-motion";
import {
  FaFlask,
  FaUsers,
  FaUniversity,
  FaGlobeAsia,
} from "react-icons/fa";

const stats = [
  {
    icon: <FaFlask />,
    value: "120+",
    title: "Research Projects",
    description:
      "Industry-driven and academic research initiatives.",
  },
  {
    icon: <FaUsers />,
    value: "80+",
    title: "Researchers",
    description:
      "Experts, faculty members and technology professionals.",
  },
  {
    icon: <FaUniversity />,
    value: "35+",
    title: "Collaborations",
    description:
      "Universities, hospitals and enterprise partnerships.",
  },
  {
    icon: <FaGlobeAsia />,
    value: "15+",
    title: "Countries",
    description:
      "Research collaborations spanning multiple regions.",
  },
];

const achievements = [
  "Artificial Intelligence & Machine Learning",
  "Healthcare Innovation",
  "Cloud & Edge Computing",
  "Cyber Security Research",
  "Digital Transformation",
  "Industry Collaboration",
];

const ResearchStats = () => {
  return (
    <section className="relative overflow-hidden bg-slate-950 py-28">

      {/* Background */}

      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900" />

      <div className="absolute -left-20 top-0 h-96 w-96 rounded-full bg-blue-600/20 blur-[140px]" />

      <div className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-[#C8A44D]/10 blur-[140px]" />

      <div className="relative mx-auto max-w-[1450px] px-6 lg:px-10">

        <div className="grid gap-20 lg:grid-cols-2">

          {/* Left */}

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .7 }}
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
              Research Impact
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
              Turning Research Into
              <span className="block text-blue-300">
                Measurable Innovation
              </span>
            </h2>

            <p
              className="
                mt-8
                text-lg
                leading-8
                text-slate-300
              "
            >
              Webhead Technologies continues to build impactful
              research through academic collaboration, industrial
              innovation and emerging technologies that solve
              real-world challenges.
            </p>

            <div className="mt-12 grid gap-4 sm:grid-cols-2">

              {achievements.map((item) => (

                <div
                  key={item}
                  className="
                    rounded-xl
                    border
                    border-white/10
                    bg-white/5
                    px-5
                    py-4
                    text-white
                    backdrop-blur-xl
                  "
                >
                  ✓ {item}
                </div>

              ))}

            </div>

          </motion.div>

          {/* Right */}

          <div className="grid gap-6 sm:grid-cols-2">

            {stats.map((stat, index) => (

              <motion.div
                key={stat.title}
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
                  y: -10,
                }}
                className="
                  rounded-[30px]
                  border
                  border-white/10
                  bg-white/5
                  p-8
                  backdrop-blur-xl
                  transition-all
                  duration-300
                  hover:border-blue-400/40
                "
              >

                <div
                  className="
                    mb-6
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
                  "
                >
                  {stat.icon}
                </div>

                <h3
                  className="
                    text-5xl
                    font-black
                    text-white
                  "
                >
                  {stat.value}
                </h3>

                <h4
                  className="
                    mt-4
                    text-2xl
                    font-bold
                    text-white
                  "
                >
                  {stat.title}
                </h4>

                <p
                  className="
                    mt-4
                    leading-8
                    text-slate-300
                  "
                >
                  {stat.description}
                </p>

              </motion.div>

            ))}

          </div>

        </div>

      </div>

    </section>
  );
};

export default ResearchStats;