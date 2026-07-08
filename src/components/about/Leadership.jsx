import { motion } from "framer-motion";
import {
  FaLinkedinIn,
  FaEnvelope,
} from "react-icons/fa";

const leaders = [
  {
    name: "Executive Leadership",
    role: "Strategic Leadership",
    description:
      "Driving the organization's long-term vision, global growth and technology leadership.",
  },
  {
    name: "AI & Research",
    role: "Research Division",
    description:
      "Leading Artificial Intelligence, data science and emerging technology research initiatives.",
  },
  {
    name: "Enterprise Solutions",
    role: "Technology Division",
    description:
      "Designing enterprise software, cloud platforms and intelligent digital transformation solutions.",
  },
  {
    name: "Training & Workforce",
    role: "Learning Division",
    description:
      "Building future-ready professionals through industry-focused training and certification programs.",
  },
];

const Leadership = () => {
  return (
    <section className="relative overflow-hidden bg-slate-50 py-28">

      {/* Background */}

      <div className="absolute inset-0 bg-gradient-to-b from-slate-50 via-white to-slate-50" />

      <div className="absolute -left-24 top-10 h-80 w-80 rounded-full bg-blue-200/20 blur-[120px]" />

      <div className="absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-[#C8A44D]/10 blur-[120px]" />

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
              tracking-[0.22em]
              text-blue-700
            "
          >
            Leadership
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
            Leadership That Inspires
            <span className="block text-blue-700">
              Innovation & Excellence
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
            Our multidisciplinary leadership team combines
            technology expertise, research excellence and
            strategic vision to create meaningful impact.
          </p>

        </motion.div>

        {/* Cards */}

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-4">

          {leaders.map((leader, index) => (

            <motion.div
              key={leader.name}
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
                  overflow-hidden
                  rounded-[30px]
                  border
                  border-white/70
                  bg-white
                  p-8
                  shadow-[0_20px_60px_rgba(15,23,42,.08)]
                  transition-all
                  duration-300
                  hover:border-blue-300
                  hover:shadow-[0_35px_80px_rgba(29,78,216,.15)]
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

                {/* Avatar */}

                <div
                  className="
                    mx-auto
                    mb-8
                    flex
                    h-28
                    w-28
                    items-center
                    justify-center
                    rounded-full
                    bg-gradient-to-br
                    from-blue-600
                    to-blue-800
                    text-4xl
                    font-black
                    text-white
                  "
                >
                  {leader.name.charAt(0)}
                </div>

                <h3 className="text-center text-2xl font-bold text-slate-900">
                  {leader.name}
                </h3>

                <p className="mt-2 text-center font-semibold text-blue-700">
                  {leader.role}
                </p>

                <p
                  className="
                    mt-6
                    text-center
                    leading-8
                    text-slate-600
                  "
                >
                  {leader.description}
                </p>

                {/* Social */}

                <div className="mt-8 flex justify-center gap-4">

                  <button
                    className="
                      flex
                      h-11
                      w-11
                      items-center
                      justify-center
                      rounded-full
                      bg-blue-50
                      text-blue-700
                      transition
                      hover:bg-blue-700
                      hover:text-white
                    "
                  >
                    <FaLinkedinIn />
                  </button>

                  <button
                    className="
                      flex
                      h-11
                      w-11
                      items-center
                      justify-center
                      rounded-full
                      bg-blue-50
                      text-blue-700
                      transition
                      hover:bg-blue-700
                      hover:text-white
                    "
                  >
                    <FaEnvelope />
                  </button>

                </div>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default Leadership;