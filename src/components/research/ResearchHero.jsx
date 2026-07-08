import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FaBrain,
  FaFlask,
  FaRobot,
  FaArrowRight,
} from "react-icons/fa";

const features = [
  {
    icon: <FaBrain />,
    title: "Artificial Intelligence",
    description:
      "Developing intelligent systems that solve real-world challenges.",
  },
  {
    icon: <FaFlask />,
    title: "Applied Research",
    description:
      "Transforming innovative ideas into practical enterprise solutions.",
  },
  {
    icon: <FaRobot />,
    title: "Emerging Technologies",
    description:
      "Exploring the future of automation, robotics and digital transformation.",
  },
];

const ResearchHero = () => {
  return (
    <section className="relative overflow-hidden bg-slate-950 pt-40 pb-28">

      {/* Background */}

      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900" />

      <div className="absolute -left-20 top-0 h-96 w-96 rounded-full bg-blue-600/20 blur-[140px]" />

      <div className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-[#C8A44D]/10 blur-[140px]" />

      <div className="relative mx-auto max-w-[1450px] px-6 lg:px-10">

        <div className="grid items-center gap-20 lg:grid-cols-2">

          {/* Left */}

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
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
              Research & Innovation
            </span>

            <h1
              className="
                mt-8
                text-5xl
                font-black
                leading-tight
                tracking-[-0.03em]
                text-white
                lg:text-7xl
              "
            >
              Engineering
              <span className="block text-blue-300">
                Tomorrow's Intelligence
              </span>
            </h1>

            <p
              className="
                mt-8
                max-w-2xl
                text-lg
                leading-9
                text-slate-300
              "
            >
              Webhead Research drives innovation in Artificial Intelligence,
              Healthcare Technologies, Data Science, Cyber Security,
              Cloud Computing and Digital Transformation through
              interdisciplinary research and industry collaboration.
            </p>

            <div className="mt-12 flex flex-wrap gap-5">

              <Link
                to="/contact"
                className="
                  flex
                  items-center
                  gap-3
                  rounded-2xl
                  bg-gradient-to-r
                  from-[#003A99]
                  to-[#0A4CC9]
                  px-8
                  py-4
                  font-semibold
                  text-white
                  shadow-[0_20px_60px_rgba(29,78,216,.30)]
                  transition-all
                  hover:-translate-y-1
                "
              >
                Collaborate With Us

                <FaArrowRight />
              </Link>

              <button
                className="
                  rounded-2xl
                  border
                  border-white/15
                  bg-white/5
                  px-8
                  py-4
                  font-semibold
                  text-white
                  backdrop-blur-xl
                  transition-all
                  hover:border-blue-400
                "
              >
                Explore Research
              </button>

            </div>

          </motion.div>

          {/* Right */}

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: .8 }}
            className="
              rounded-[36px]
              border
              border-white/10
              bg-white/5
              p-8
              backdrop-blur-xl
            "
          >

            <div className="space-y-6">

              {features.map((item) => (

                <motion.div
                  key={item.title}
                  whileHover={{ x: 10 }}
                  className="
                    flex
                    items-start
                    gap-6
                    rounded-3xl
                    border
                    border-white/10
                    bg-white/5
                    p-6
                  "
                >

                  <div
                    className="
                      flex
                      h-16
                      w-16
                      items-center
                      justify-center
                      rounded-2xl
                      bg-gradient-to-br
                      from-blue-600
                      to-blue-800
                      text-3xl
                      text-white
                    "
                  >
                    {item.icon}
                  </div>

                  <div>

                    <h3 className="text-2xl font-bold text-white">
                      {item.title}
                    </h3>

                    <p className="mt-3 leading-7 text-slate-300">
                      {item.description}
                    </p>

                  </div>

                </motion.div>

              ))}

            </div>

            <div
              className="
                mt-8
                rounded-3xl
                bg-gradient-to-r
                from-[#003A99]
                to-[#0A4CC9]
                p-8
                text-center
                text-white
              "
            >
              <h2 className="text-5xl font-black">
                120+
              </h2>

              <p className="mt-3 text-blue-100">
                Active Research Projects
              </p>
            </div>

          </motion.div>

        </div>

      </div>

    </section>
  );
};

export default ResearchHero;