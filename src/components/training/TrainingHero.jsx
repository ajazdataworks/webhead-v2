import { motion } from "framer-motion";
import {
  FaArrowRight,
  FaGraduationCap,
  FaBrain,
  FaCloud,
  FaShieldAlt,
  FaChartLine,
  FaCode,
  FaRobot,
} from "react-icons/fa";

const technologies = [
  {
    title: "Artificial Intelligence",
    icon: <FaBrain />,
    position: "top-0 left-12",
  },
  {
    title: "Cloud",
    icon: <FaCloud />,
    position: "top-8 right-0",
  },
  {
    title: "Cyber Security",
    icon: <FaShieldAlt />,
    position: "right-6 bottom-20",
  },
  {
    title: "Power BI",
    icon: <FaChartLine />,
    position: "bottom-6 left-8",
  },
  {
    title: "Full Stack",
    icon: <FaCode />,
    position: "left-0 top-40",
  },
  {
    title: "AI Agents",
    icon: <FaRobot />,
    position: "right-8 top-48",
  },
];

const TrainingHero = () => {
  return (
    <section className="relative overflow-hidden bg-white pt-40 pb-24">

      {/* Background */}

      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-slate-50" />

      <div className="absolute -left-24 top-0 h-80 w-80 rounded-full bg-blue-300/20 blur-[120px]" />

      <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-[#C8A44D]/10 blur-[120px]" />

      <div className="relative mx-auto flex max-w-[1450px] items-center gap-16 px-6 lg:px-10">

        {/* Left */}

        <motion.div
          initial={{
            opacity: 0,
            x: -60,
          }}
          whileInView={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: .8,
          }}
          viewport={{
            once: true,
          }}
          className="flex-1"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-5 py-2">

            <FaGraduationCap className="text-blue-700" />

            <span className="text-sm font-semibold uppercase tracking-[0.22em] text-blue-700">
              Enterprise Learning
            </span>

          </div>

          <h1 className="mt-8 text-6xl font-black leading-[1.08] tracking-[-0.04em] text-slate-900">

            Transform

            <span className="block text-blue-700">
              Professionals
            </span>

            Into

            <span className="block">
              Industry Leaders
            </span>

          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-600">

            Accelerate careers through globally relevant
            training programs in Artificial Intelligence,
            Data Analytics, Cloud Computing,
            Cybersecurity, Software Engineering,
            Digital Transformation and emerging technologies.

          </p>

          {/* CTA */}

          <div className="mt-10 flex flex-wrap gap-5">

            <button
              className="
              group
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
              shadow-xl
              transition-all
              duration-300
              hover:-translate-y-1
              "
            >

              Explore Programs

              <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />

            </button>

            <button
              className="
              rounded-2xl
              border
              border-blue-200
              bg-white
              px-8
              py-4
              font-semibold
              text-slate-700
              shadow-md
              transition-all
              duration-300
              hover:border-blue-700
              hover:text-blue-700
              "
            >

              Corporate Training

            </button>

          </div>

          {/* Highlights */}

          <div className="mt-12 grid grid-cols-2 gap-5">

            {[
              "Live Instructor Led",
              "Industry Projects",
              "Globally Recognized Certifications",
              "Placement Assistance",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-3"
              >
                <div className="h-2.5 w-2.5 rounded-full bg-blue-700" />

                <span className="font-medium text-slate-700">
                  {item}
                </span>

              </div>
            ))}

          </div>

        </motion.div>

        {/* Right */}

        <motion.div
          initial={{
            opacity: 0,
            scale: .9,
          }}
          whileInView={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            duration: .8,
          }}
          viewport={{
            once: true,
          }}
          className="relative hidden h-[650px] w-[650px] lg:block"
        >

          {/* Center */}

          <div
            className="
            absolute
            left-1/2
            top-1/2
            flex
            h-[300px]
            w-[300px]
            -translate-x-1/2
            -translate-y-1/2
            flex-col
            items-center
            justify-center
            rounded-full
            bg-gradient-to-br
            from-slate-900
            via-blue-900
            to-blue-700
            shadow-[0_35px_90px_rgba(29,78,216,.35)]
            "
          >

            <div className="rounded-full border border-[#C8A44D]/40 bg-[#C8A44D]/10 px-5 py-2 text-xs font-bold uppercase tracking-[0.25em] text-[#F6D87A]">

              Enterprise Learning

            </div>

            <h2 className="mt-6 text-5xl font-black tracking-[0.12em] text-white">
              WEBHEAD
            </h2>

            <p className="mt-4 text-xl font-medium text-blue-100">
              Academy
            </p>

          </div>

          {/* Orbit */}

          <div className="absolute inset-10 rounded-full border border-blue-200" />

          <div className="absolute inset-20 rounded-full border border-dashed border-blue-300" />

          {technologies.map((item) => (
            <motion.div
              key={item.title}
              whileHover={{
                y: -8,
                scale: 1.05,
              }}
              className={`absolute ${item.position}`}
            >
              <div
                className="
                flex
                w-44
                flex-col
                items-center
                rounded-3xl
                border
                border-white/60
                bg-white/90
                px-6
                py-6
                text-center
                shadow-xl
                backdrop-blur-xl
                "
              >

                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-2xl text-blue-700">

                  {item.icon}

                </div>

                <h3 className="font-bold text-slate-900">

                  {item.title}

                </h3>

              </div>
            </motion.div>
          ))}

        </motion.div>

      </div>

    </section>
  );
};

export default TrainingHero;