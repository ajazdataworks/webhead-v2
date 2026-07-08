import { motion } from "framer-motion";
import {
  FaHeartbeat,
  FaCity,
  FaLeaf,
  FaCogs,
  FaMicroscope,
  FaBrain,
} from "react-icons/fa";

const programs = [
  {
    icon: <FaHeartbeat />,
    title: "AI for Healthcare",
    description:
      "Developing intelligent clinical decision support, medical imaging, disease prediction and digital healthcare solutions.",
  },
  {
    icon: <FaCity />,
    title: "Smart Cities",
    description:
      "Creating intelligent urban ecosystems using IoT, AI, GIS and real-time analytics for sustainable development.",
  },
  {
    icon: <FaLeaf />,
    title: "Sustainable Computing",
    description:
      "Researching energy-efficient computing, green cloud infrastructure and environmentally responsible technologies.",
  },
  {
    icon: <FaCogs />,
    title: "Digital Transformation",
    description:
      "Helping enterprises modernize through AI, automation, cloud computing and intelligent business platforms.",
  },
  {
    icon: <FaMicroscope />,
    title: "Precision Medicine",
    description:
      "Applying AI and data science to personalized healthcare, genomics and predictive treatment strategies.",
  },
  {
    icon: <FaBrain />,
    title: "Intelligent Automation",
    description:
      "Designing autonomous workflows, robotic process automation and enterprise AI systems.",
  },
];

const ResearchPrograms = () => {
  return (
    <section className="relative overflow-hidden bg-slate-50 py-28">

      {/* Background */}

      <div className="absolute inset-0 bg-gradient-to-b from-slate-50 via-white to-slate-50" />

      <div className="absolute -left-20 top-0 h-80 w-80 rounded-full bg-blue-200/20 blur-[130px]" />

      <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-[#C8A44D]/10 blur-[130px]" />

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
            Flagship Programs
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
            Research That Creates
            <span className="block text-blue-700">
              Global Impact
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
            Our flagship research initiatives solve complex
            industrial, healthcare and societal challenges using
            emerging technologies.
          </p>

        </motion.div>

        {/* Cards */}

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {programs.map((program, index) => (

            <motion.div
              key={program.title}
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
              className="group"
            >

              <div
                className="
                  relative
                  h-full
                  overflow-hidden
                  rounded-[30px]
                  border
                  border-white/70
                  bg-white/90
                  p-8
                  shadow-[0_20px_55px_rgba(15,23,42,.08)]
                  backdrop-blur-xl
                  transition-all
                  duration-300
                  hover:border-blue-300
                  hover:shadow-[0_35px_80px_rgba(29,78,216,.16)]
                "
              >

                {/* Accent */}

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

                {/* Icon */}

                <div
                  className="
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
                    shadow-xl
                    transition-all
                    duration-300
                    group-hover:scale-110
                  "
                >
                  {program.icon}
                </div>

                <h3
                  className="
                    text-2xl
                    font-bold
                    text-slate-900
                  "
                >
                  {program.title}
                </h3>

                <p
                  className="
                    mt-5
                    text-[16px]
                    leading-8
                    text-slate-600
                  "
                >
                  {program.description}
                </p>

                <div
                  className="
                    mt-8
                    inline-flex
                    rounded-full
                    border
                    border-blue-200
                    bg-blue-50
                    px-4
                    py-2
                    text-sm
                    font-semibold
                    text-blue-700
                  "
                >
                  Active Research Program
                </div>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default ResearchPrograms;