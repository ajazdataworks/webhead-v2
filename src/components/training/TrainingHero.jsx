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
    position:
      "top-2 left-16 xl:left-20",
  },
  {
    title: "Cloud",
    icon: <FaCloud />,
    position:
      "top-10 right-6",
  },
  {
    title: "Cyber Security",
    icon: <FaShieldAlt />,
    position:
      "right-10 bottom-20",
  },
  {
    title: "Power BI",
    icon: <FaChartLine />,
    position:
      "bottom-8 left-14",
  },
  {
    title: "Full Stack",
    icon: <FaCode />,
    position:
      "left-0 top-40",
  },
  {
    title: "AI Agents",
    icon: <FaRobot />,
    position:
      "right-0 top-44",
  },
];

const TrainingHero = () => {
  return (
    <section className="relative overflow-hidden bg-white pt-40 pb-24">

      {/* Background */}

      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-slate-50" />

      <div className="absolute -left-24 top-0 h-80 w-80 rounded-full bg-blue-300/20 blur-[120px]" />

      <div className="absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-[#C8A44D]/10 blur-[120px]" />

      <div
        className="
          relative
          mx-auto
          flex
          max-w-[1450px]
          flex-col
          items-center
          gap-16
          px-6
          lg:flex-row
          lg:px-10
        "
      >

        {/* LEFT */}

        <motion.div
          initial={{
            opacity: 0,
            x: -60,
          }}
          whileInView={{
            opacity: 1,
            x: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: .8,
          }}
          className="flex-1"
        >

          <div
            className="
              inline-flex
              items-center
              gap-2
              rounded-full
              border
              border-blue-200
              bg-blue-50
              px-5
              py-2
            "
          >

            <FaGraduationCap className="text-blue-700" />

            <span
              className="
                text-sm
                font-semibold
                uppercase
                tracking-[0.22em]
                text-blue-700
              "
            >
              Enterprise Learning
            </span>

          </div>

          <h1
            className="
              mt-8
              text-5xl
              font-black
              leading-[1.08]
              tracking-[-0.04em]
              text-slate-900
              xl:text-6xl
            "
          >

            Transform

            <span className="block text-blue-700">
              Professionals
            </span>

            Into

            <span className="block">
              Industry Leaders
            </span>

          </h1>

          <p
            className="
              mt-8
              max-w-2xl
              text-lg
              leading-8
              text-slate-600
            "
          >

            Accelerate careers through globally relevant
            training programs in Artificial Intelligence,
            Data Analytics, Cloud Computing,
            Cybersecurity, Software Engineering,
            Digital Transformation and emerging
            technologies.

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

              <FaArrowRight
                className="
                  transition-transform
                  duration-300
                  group-hover:translate-x-1
                "
              />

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
        
        {/* RIGHT */}

        <motion.div
          initial={{
            opacity: 0,
            scale: 0.92,
          }}
          whileInView={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            duration: 0.8,
          }}
          viewport={{
            once: true,
          }}
          className="
            relative
            hidden
            h-[540px]
            w-[540px]
            xl:h-[580px]
            xl:w-[580px]
            lg:block
          "
        >

          {/* Background Glow */}

          <div
            className="
              absolute
              left-1/2
              top-1/2
              h-[360px]
              w-[360px]
              -translate-x-1/2
              -translate-y-1/2
              rounded-full
              bg-blue-200/20
              blur-[80px]
            "
          />

          {/* Orbit Rings */}

          <div
            className="
              absolute
              inset-10
              rounded-full
              border
              border-[#C8A44D]/20
            "
          />

          <div
            className="
              absolute
              inset-20
              rounded-full
              border
              border-dashed
              border-blue-200
            "
          />

          <div
            className="
              absolute
              inset-32
              rounded-full
              border
              border-blue-100
            "
          />

          {/* Center Globe */}

          <motion.div
            whileHover={{
              scale: 1.03,
            }}
            className="
              absolute
              left-1/2
              top-1/2
              flex
              h-[240px]
              w-[240px]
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
              shadow-[0_35px_90px_rgba(29,78,216,.30)]
            "
          >

            <div
              className="
                rounded-full
                border
                border-[#C8A44D]/40
                bg-[#C8A44D]/10
                px-5
                py-2
                text-[11px]
                font-bold
                uppercase
                tracking-[0.24em]
                text-[#F6D87A]
              "
            >
              Enterprise Learning
            </div>

            <h2
              className="
                mt-5
                text-[42px]
                font-black
                tracking-[0.10em]
                text-white
              "
            >
              WEBHEAD
            </h2>

            <p
              className="
                mt-3
                text-lg
                font-medium
                text-blue-100
              "
            >
              Academy
            </p>

          </motion.div>

          {/* Technology Cards */}

          {technologies.map((item) => (

            <motion.div
              key={item.title}
              whileHover={{
                y: -8,
                scale: 1.05,
              }}
              transition={{
                duration: 0.25,
              }}
              className={`absolute ${item.position}`}
            >

              <div
                className="
                  relative
                  overflow-hidden
                  flex
                  w-36
                  xl:w-40
                  flex-col
                  items-center
                  rounded-2xl
                  border
                  border-[#C8A44D]/35
                 bg-gradient-to-br
                from-[#FFFFFF]
                via-[#F8FBFF]
                to-[#FFF8EA]
                  px-4
                  py-4
                  text-center
                  shadow-[0_18px_45px_rgba(200,164,77,.18)]
                  backdrop-blur-xl
                  transition-all
                  duration-300
                 hover:border-[#D4AF37]
                 hover:shadow-[0_30px_70px_rgba(212,175,55,.28)]
                "

              >
              <div
                className="
                  absolute
                  -top-10
                  right-0
                  h-24
                  w-24
                  rounded-full
                  bg-[#F6D87A]/20
                  blur-2xl
                "
              />

                {/* Gold Accent */}

                <div
                  className="
                    absolute
                    left-5
                    right-5
                    top-0
                    h-[2px]
                    rounded-full
                    bg-gradient-to-r
                    from-transparent
                    via-[#C8A44D]
                    to-transparent
                  "
                />

                {/* Icon */}

                <div
                  className="
                    mb-3
                    flex
                    h-12
                    w-12
                    items-center
                    justify-center
                    rounded-xl
                    bg-gradient-to-br
                  from-[#EEF5FF]
                  via-[#F8FBFF]
                  to-[#FFF4D9]
                    text-xl
                    text-blue-700
                  "
                >
                  {item.icon}
                </div>

                <h3
                  className="
                    text-sm
                    font-bold
                    leading-5
                    text-slate-900
                  "
                >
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