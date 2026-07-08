import { motion } from "framer-motion";
import {
  FaLightbulb,
  FaBookOpen,
  FaDatabase,
  FaFlask,
  FaBrain,
  FaCheckCircle,
  FaFileAlt,
  FaRocket,
} from "react-icons/fa";

const methodology = [
  {
    icon: <FaLightbulb />,
    title: "Research Idea",
    description:
      "Identify real-world challenges and innovative opportunities.",
  },
  {
    icon: <FaBookOpen />,
    title: "Literature Review",
    description:
      "Study existing research, technologies and industry trends.",
  },
  {
    icon: <FaDatabase />,
    title: "Data Collection",
    description:
      "Acquire, prepare and validate quality datasets.",
  },
  {
    icon: <FaFlask />,
    title: "Experimentation",
    description:
      "Design experiments and evaluate multiple approaches.",
  },
  {
    icon: <FaBrain />,
    title: "Model Development",
    description:
      "Build intelligent models using advanced AI techniques.",
  },
  {
    icon: <FaCheckCircle />,
    title: "Validation",
    description:
      "Verify performance, accuracy and reliability.",
  },
  {
    icon: <FaFileAlt />,
    title: "Publication",
    description:
      "Publish findings through journals and conferences.",
  },
  {
    icon: <FaRocket />,
    title: "Technology Transfer",
    description:
      "Transform research into industry-ready solutions.",
  },
];

const Methodology = () => {
  return (
    <section className="relative overflow-hidden bg-white py-28">

      {/* Background */}

      <div className="absolute inset-0 bg-gradient-to-b from-white via-slate-50 to-white" />

      <div className="absolute -left-24 top-10 h-80 w-80 rounded-full bg-blue-200/20 blur-[130px]" />

      <div className="absolute -right-20 bottom-10 h-72 w-72 rounded-full bg-[#C8A44D]/10 blur-[130px]" />

      <div className="relative mx-auto max-w-[1500px] px-6 lg:px-10">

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
            Research Methodology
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
            From Concept
            <span className="block text-blue-700">
              To Real-World Innovation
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
            Every research initiative follows a structured,
            evidence-driven process ensuring innovation,
            scientific integrity and practical impact.
          </p>

        </motion.div>

        {/* Timeline */}

        <div className="relative mt-24">

          {/* Center Line */}

          <div
            className="
              absolute
              left-0
              right-0
              top-10
              hidden
              h-[3px]
              rounded-full
              bg-gradient-to-r
              from-[#1D4ED8]
              via-[#3B82F6]
              to-[#C8A44D]
              xl:block
            "
          />

          <div className="grid gap-8 xl:grid-cols-8">

            {methodology.map((step, index) => (

              <motion.div
                key={step.title}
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
                whileHover={{
                  y: -10,
                }}
                className="relative text-center"
              >

                {/* Icon */}

                <div
                  className="
                    relative
                    z-10
                    mx-auto
                    flex
                    h-20
                    w-20
                    items-center
                    justify-center
                    rounded-full
                    bg-gradient-to-br
                    from-blue-600
                    to-blue-800
                    text-3xl
                    text-white
                    shadow-[0_20px_50px_rgba(29,78,216,.30)]
                  "
                >
                  {step.icon}
                </div>

                {/* Step */}

                <div
                  className="
                    absolute
                    right-7
                    top-0
                    flex
                    h-8
                    w-8
                    items-center
                    justify-center
                    rounded-full
                    bg-[#C8A44D]
                    text-sm
                    font-bold
                    text-white
                  "
                >
                  {index + 1}
                </div>

                {/* Card */}

                <div
                  className="
                    mt-10
                    rounded-[28px]
                    border
                    border-white/70
                    bg-white/90
                    p-6
                    shadow-[0_20px_55px_rgba(15,23,42,.08)]
                    backdrop-blur-xl
                    transition-all
                    duration-300
                    hover:border-blue-300
                    hover:shadow-[0_35px_75px_rgba(29,78,216,.15)]
                  "
                >

                  <h3 className="text-xl font-bold text-slate-900">
                    {step.title}
                  </h3>

                  <p
                    className="
                      mt-4
                      text-sm
                      leading-7
                      text-slate-600
                    "
                  >
                    {step.description}
                  </p>

                </div>

              </motion.div>

            ))}

          </div>

        </div>

      </div>

    </section>
  );
};

export default Methodology;