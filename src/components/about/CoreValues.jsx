import { motion } from "framer-motion";
import {
  FaLightbulb,
  FaShieldAlt,
  FaAward,
  FaUsers,
  FaLeaf,
  FaBrain,
} from "react-icons/fa";

const values = [
  {
    icon: <FaLightbulb />,
    title: "Innovation",
    description:
      "We continuously innovate to solve complex business and societal challenges through emerging technologies.",
  },
  {
    icon: <FaShieldAlt />,
    title: "Integrity",
    description:
      "Trust, transparency and ethical responsibility are the foundation of every engagement we undertake.",
  },
  {
    icon: <FaAward />,
    title: "Excellence",
    description:
      "We pursue the highest standards in engineering, research, quality and customer success.",
  },
  {
    icon: <FaUsers />,
    title: "Collaboration",
    description:
      "We believe breakthrough innovation happens through teamwork, diversity and strong partnerships.",
  },
  {
    icon: <FaBrain />,
    title: "Research",
    description:
      "Research and continuous learning enable us to create intelligent, future-ready enterprise solutions.",
  },
  {
    icon: <FaLeaf />,
    title: "Sustainability",
    description:
      "We build technology that creates lasting value for businesses, communities and the environment.",
  },
];

const CoreValues = () => {
  return (
    <section className="relative overflow-hidden bg-white py-28">

      {/* Background */}

      <div className="absolute inset-0 bg-gradient-to-b from-white via-blue-50/40 to-white" />

      <div className="absolute -left-20 top-10 h-80 w-80 rounded-full bg-blue-200/20 blur-[120px]" />

      <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-[#C8A44D]/10 blur-[120px]" />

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
            Core Values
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
            Values That Shape
            <span className="block text-blue-700">
              Everything We Build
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
            Our culture is built upon innovation, integrity,
            collaboration and continuous research, enabling us
            to deliver transformative technology solutions.
          </p>

        </motion.div>

        {/* Cards */}

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {values.map((value, index) => (

            <motion.div
              key={value.title}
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
                    transition-all
                    duration-300
                    group-hover:scale-110
                  "
                >
                  {value.icon}
                </div>

                <h3 className="text-2xl font-bold text-slate-900">
                  {value.title}
                </h3>

                <p
                  className="
                    mt-5
                    text-[16px]
                    leading-8
                    text-slate-600
                  "
                >
                  {value.description}
                </p>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default CoreValues;