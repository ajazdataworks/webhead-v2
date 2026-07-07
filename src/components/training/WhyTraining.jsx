import { motion } from "framer-motion";
import {
  FaUserGraduate,
  FaLaptopCode,
  FaBriefcase,
  FaCertificate,
  FaChalkboardTeacher,
  FaUsers,
} from "react-icons/fa";

const features = [
  {
    icon: <FaChalkboardTeacher />,
    title: "Expert Mentors",
    description:
      "Learn from experienced industry professionals with practical expertise.",
  },
  {
    icon: <FaLaptopCode />,
    title: "Hands-on Learning",
    description:
      "Build real-world projects using modern tools, frameworks and technologies.",
  },
  {
    icon: <FaCertificate />,
    title: "Industry Certifications",
    description:
      "Earn recognized certifications that strengthen your professional profile.",
  },
  {
    icon: <FaBriefcase />,
    title: "Career Support",
    description:
      "Resume building, interview preparation and placement assistance for learners.",
  },
  {
    icon: <FaUsers />,
    title: "Corporate Programs",
    description:
      "Customized workforce development solutions for enterprises and institutions.",
  },
  {
    icon: <FaUserGraduate />,
    title: "Lifetime Learning",
    description:
      "Access updated learning resources and mentorship beyond course completion.",
  },
];

const WhyTraining = () => {
  return (
    <section className="relative overflow-hidden bg-slate-50 py-28">

      <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-blue-200/20 blur-[120px]" />

      <div className="absolute right-0 bottom-0 h-72 w-72 rounded-full bg-[#C8A44D]/10 blur-[120px]" />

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
            Why Choose Webhead Academy
          </span>

          <h2 className="mt-6 text-5xl font-black tracking-[-0.03em] text-slate-900">

            Learning Designed For
            <span className="block text-blue-700">
              Tomorrow's Professionals
            </span>

          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">

            Our learning ecosystem combines expert mentorship,
            practical experience, industry certifications and
            career-focused training to prepare learners for
            rapidly evolving technologies.

          </p>

        </motion.div>

        {/* Cards */}

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {features.map((feature, index) => (

            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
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
                shadow-[0_20px_50px_rgba(15,23,42,.08)]
                backdrop-blur-xl
                transition-all
                duration-300
                hover:border-blue-300
                hover:shadow-[0_30px_70px_rgba(29,78,216,.16)]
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
                  h-16
                  w-16
                  items-center
                  justify-center
                  rounded-2xl
                  bg-gradient-to-br
                  from-blue-50
                  to-blue-100
                  text-3xl
                  text-blue-700
                  shadow-lg
                  transition-all
                  duration-300
                  group-hover:scale-110
                  group-hover:bg-blue-700
                  group-hover:text-white
                  "
                >
                  {feature.icon}
                </div>

                <h3 className="text-2xl font-bold text-slate-900">
                  {feature.title}
                </h3>

                <p className="mt-5 text-[17px] leading-8 text-slate-600">
                  {feature.description}
                </p>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default WhyTraining;