import { motion } from "framer-motion";
import {
  FaUserGraduate,
  FaBuilding,
  FaCertificate,
  FaLaptopCode,
} from "react-icons/fa";

const stats = [
  {
    value: "10K+",
    label: "Professionals Trained",
    icon: <FaUserGraduate />,
    color: "from-blue-600 to-blue-800",
  },
  {
    value: "300+",
    label: "Corporate Programs",
    icon: <FaBuilding />,
    color: "from-[#0A4CC9] to-[#003A99]",
  },
  {
    value: "40+",
    label: "Technology Tracks",
    icon: <FaLaptopCode />,
    color: "from-slate-800 to-slate-900",
  },
  {
    value: "95%",
    label: "Certification Success",
    icon: <FaCertificate />,
    color: "from-[#C8A44D] to-[#B58B2F]",
  },
];

const TrainingStats = () => {
  return (
    <section className="relative overflow-hidden bg-white py-28">

      {/* Background */}

      <div className="absolute inset-0 bg-gradient-to-b from-white via-blue-50/40 to-white" />

      <div className="absolute -left-24 top-0 h-80 w-80 rounded-full bg-blue-200/20 blur-[130px]" />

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
            Our Impact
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
            Trusted By
            <span className="block text-blue-700">
              Learners & Enterprises
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Delivering measurable learning outcomes through
            enterprise-focused education, innovation and
            industry collaboration.
          </p>

        </motion.div>

        {/* Statistics */}

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-4">

          {stats.map((item, index) => (

            <motion.div
              key={item.label}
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
                scale: 1.02,
              }}
              className="group"
            >

              <div
                className="
                  relative
                  overflow-hidden
                  rounded-[32px]
                  border
                  border-white/70
                  bg-white/90
                  p-8
                  text-center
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
                    left-1/2
                    top-0
                    h-1
                    w-16
                    -translate-x-1/2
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
                  className={`
                    mx-auto
                    flex
                    h-18
                    w-18
                    items-center
                    justify-center
                    rounded-2xl
                    bg-gradient-to-br
                    ${item.color}
                    text-3xl
                    text-white
                    shadow-xl
                    transition-all
                    duration-300
                    group-hover:scale-110
                  `}
                >
                  {item.icon}
                </div>

                {/* Value */}

                <h3 className="mt-8 text-5xl font-black tracking-tight text-slate-900">
                  {item.value}
                </h3>

                {/* Label */}

                <p className="mt-4 text-lg font-semibold text-slate-600">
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

export default TrainingStats;