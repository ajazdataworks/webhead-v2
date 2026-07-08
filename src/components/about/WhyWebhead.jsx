import { motion } from "framer-motion";
import {
  FaBrain,
  FaCloud,
  FaShieldAlt,
  FaGlobe,
  FaUsers,
  FaAward,
} from "react-icons/fa";

const features = [
  {
    icon: <FaBrain />,
    title: "AI-First Innovation",
    description:
      "Building intelligent enterprise solutions powered by Artificial Intelligence, automation and data-driven decision making.",
  },
  {
    icon: <FaCloud />,
    title: "Enterprise Technology",
    description:
      "Scalable cloud-native platforms designed for security, performance and long-term digital transformation.",
  },
  {
    icon: <FaShieldAlt />,
    title: "Security & Trust",
    description:
      "Delivering reliable solutions with enterprise-grade security, privacy and compliance standards.",
  },
  {
    icon: <FaGlobe />,
    title: "Global Perspective",
    description:
      "Combining international best practices with localized expertise to solve modern business challenges.",
  },
  {
    icon: <FaUsers />,
    title: "Research & Talent",
    description:
      "A multidisciplinary team of researchers, engineers and technology professionals driving continuous innovation.",
  },
  {
    icon: <FaAward />,
    title: "Customer Success",
    description:
      "Long-term partnerships focused on measurable outcomes, business value and sustainable growth.",
  },
];

const WhyWebhead = () => {
  return (
    <section className="relative overflow-hidden bg-slate-950 py-28">

      {/* Background */}

      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900" />

      <div className="absolute -left-20 top-0 h-96 w-96 rounded-full bg-blue-600/20 blur-[150px]" />

      <div className="absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-[#C8A44D]/10 blur-[150px]" />

      <div className="relative mx-auto max-w-[1450px] px-6 lg:px-10">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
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
            Why Choose Webhead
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
            Trusted By Organizations
            <span className="block text-blue-300">
              That Value Innovation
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
            We combine research, innovation and enterprise technology
            to deliver scalable digital solutions that create lasting
            business impact.
          </p>

        </motion.div>

        {/* Cards */}

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {features.map((item, index) => (

            <motion.div
              key={item.title}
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
                duration: 0.55,
                delay: index * 0.08,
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
                  rounded-[32px]
                  border
                  border-white/10
                  bg-white/5
                  p-8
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

                {/* Glow */}

                <div
                  className="
                    absolute
                    -right-12
                    -top-12
                    h-32
                    w-32
                    rounded-full
                    bg-blue-500/20
                    blur-3xl
                    opacity-0
                    transition-all
                    duration-500
                    group-hover:opacity-100
                  "
                />

                {/* Icon */}

                <div
                  className="
                    relative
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
                  {item.icon}
                </div>

                <h3
                  className="
                    text-2xl
                    font-bold
                    text-white
                  "
                >
                  {item.title}
                </h3>

                <p
                  className="
                    mt-5
                    text-[16px]
                    leading-8
                    text-slate-300
                  "
                >
                  {item.description}
                </p>

                <div
                  className="
                    mt-8
                    inline-flex
                    rounded-full
                    border
                    border-blue-400/30
                    bg-blue-500/10
                    px-4
                    py-2
                    text-sm
                    font-semibold
                    text-blue-300
                  "
                >
                  Enterprise Advantage
                </div>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default WhyWebhead;