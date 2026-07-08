import { motion } from "framer-motion";
import {
  FaProjectDiagram,
  FaUsers,
  FaGraduationCap,
  FaGlobe,
} from "react-icons/fa";

const stats = [
  {
    value: "50+",
    label: "Projects Delivered",
    icon: <FaProjectDiagram />,
  },
  {
    value: "100+",
    label: "Enterprise Clients",
    icon: <FaUsers />,
  },
  {
    value: "5,000+",
    label: "Professionals Trained",
    icon: <FaGraduationCap />,
  },
  {
    value: "10+",
    label: "Industry Domains",
    icon: <FaGlobe />,
  },
];

const Achievements = () => {
  return (
    <section className="relative overflow-hidden bg-slate-950 py-28">

      {/* Background */}

      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900" />

      <div className="absolute -left-24 top-0 h-96 w-96 rounded-full bg-blue-600/20 blur-[150px]" />

      <div className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-[#C8A44D]/10 blur-[150px]" />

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
              tracking-[0.22em]
              text-[#F6D87A]
            "
          >
            Our Achievements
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
            Delivering Measurable
            <span className="block text-blue-300">
              Business Impact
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
            Every milestone represents our commitment to innovation,
            quality and creating long-term value for organizations,
            institutions and professionals.
          </p>

        </motion.div>

        {/* Stats */}

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-4">

          {stats.map((item, index) => (

            <motion.div
              key={item.label}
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
              className="group"
            >

              <div
                className="
                  relative
                  overflow-hidden
                  rounded-[30px]
                  border
                  border-white/10
                  bg-white/5
                  p-10
                  backdrop-blur-xl
                  transition-all
                  duration-300
                  hover:border-blue-400/40
                  hover:bg-white/10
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
                    mx-auto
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
                  {item.icon}
                </div>

                <h3
                  className="
                    mt-8
                    text-center
                    text-5xl
                    font-black
                    text-white
                  "
                >
                  {item.value}
                </h3>

                <p
                  className="
                    mt-4
                    text-center
                    text-lg
                    font-medium
                    text-slate-300
                  "
                >
                  {item.label}
                </p>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default Achievements;