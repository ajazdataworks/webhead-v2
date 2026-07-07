import { motion } from "framer-motion";
import {
  FaUserPlus,
  FaChalkboardTeacher,
  FaLaptopCode,
  FaProjectDiagram,
  FaCertificate,
  FaBriefcase,
} from "react-icons/fa";

const steps = [
  {
    title: "Enroll",
    icon: <FaUserPlus />,
    description:
      "Choose the right learning pathway aligned with your career goals.",
  },
  {
    title: "Learn",
    icon: <FaChalkboardTeacher />,
    description:
      "Attend instructor-led sessions with practical demonstrations.",
  },
  {
    title: "Practice",
    icon: <FaLaptopCode />,
    description:
      "Strengthen concepts through labs, coding exercises and assignments.",
  },
  {
    title: "Build",
    icon: <FaProjectDiagram />,
    description:
      "Develop industry-grade capstone projects for your portfolio.",
  },
  {
    title: "Certified",
    icon: <FaCertificate />,
    description:
      "Earn professional certifications demonstrating your expertise.",
  },
  {
    title: "Career",
    icon: <FaBriefcase />,
    description:
      "Receive placement assistance, interview preparation and career guidance.",
  },
];

const LearningJourney = () => {
  return (
    <section className="relative overflow-hidden bg-slate-50 py-28">

      {/* Background */}

      <div className="absolute inset-0 bg-gradient-to-b from-slate-50 via-white to-slate-50" />

      <div className="absolute -left-24 top-20 h-80 w-80 rounded-full bg-blue-200/20 blur-[120px]" />

      <div className="absolute -right-20 bottom-10 h-72 w-72 rounded-full bg-[#C8A44D]/10 blur-[120px]" />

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
            Learning Journey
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
            Your Journey From
            <span className="block text-blue-700">
              Learning To Leadership
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Every learner follows a structured pathway designed
            to build technical expertise, practical experience
            and career readiness.
          </p>

        </motion.div>

        {/* Timeline */}

        <div className="relative mt-24">

          {/* Center Line */}

          <div className="absolute left-0 right-0 top-10 hidden h-[3px] bg-gradient-to-r from-[#1D4ED8] via-[#3B82F6] to-[#C8A44D] xl:block" />

          <div className="grid gap-8 xl:grid-cols-6">

            {steps.map((step, index) => (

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

                {/* Number */}

                <div
                  className="
                    absolute
                    right-8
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
                    p-7
                    shadow-[0_20px_55px_rgba(15,23,42,.08)]
                    backdrop-blur-xl
                    transition-all
                    duration-300
                    hover:border-blue-300
                    hover:shadow-[0_30px_70px_rgba(29,78,216,.16)]
                  "
                >

                  <h3 className="text-2xl font-bold text-slate-900">
                    {step.title}
                  </h3>

                  <p className="mt-5 text-[16px] leading-7 text-slate-600">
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

export default LearningJourney;