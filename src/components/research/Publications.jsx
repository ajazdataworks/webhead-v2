import { motion } from "framer-motion";
import {
  FaBookOpen,
  FaFileAlt,
  FaGlobe,
  FaCode,
  FaChalkboardTeacher,
  FaArrowRight,
} from "react-icons/fa";

const publications = [
  {
    icon: <FaBookOpen />,
    title: "Research Papers",
    description:
      "Peer-reviewed publications presenting innovative research findings, scientific discoveries and technological advancements.",
    badge: "Journal Publications",
  },
  {
    icon: <FaFileAlt />,
    title: "White Papers",
    description:
      "Technical reports covering enterprise AI, digital transformation, cloud computing and emerging technologies.",
    badge: "Enterprise Research",
  },
  {
    icon: <FaChalkboardTeacher />,
    title: "Conference Papers",
    description:
      "Research contributions presented at national and international conferences across multiple technology domains.",
    badge: "Global Conferences",
  },
  {
    icon: <FaCode />,
    title: "Open Source Projects",
    description:
      "Research-driven frameworks, AI models and developer tools shared with the global technology community.",
    badge: "Open Innovation",
  },
  {
    icon: <FaGlobe />,
    title: "Case Studies",
    description:
      "Industry success stories demonstrating measurable impact through AI, automation and enterprise transformation.",
    badge: "Industry Solutions",
  },
  {
    icon: <FaArrowRight />,
    title: "Technical Reports",
    description:
      "Comprehensive documentation covering research methodology, experimentation and implementation outcomes.",
    badge: "Technical Documentation",
  },
];

const Publications = () => {
  return (
    <section className="relative overflow-hidden bg-white py-28">

      {/* Background */}

      <div className="absolute inset-0 bg-gradient-to-b from-white via-blue-50/40 to-white" />

      <div className="absolute -left-24 top-10 h-80 w-80 rounded-full bg-blue-200/20 blur-[130px]" />

      <div className="absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-[#C8A44D]/10 blur-[130px]" />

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
            Publications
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
            Advancing Knowledge Through
            <span className="block text-blue-700">
              Research Publications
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
            We publish high-quality scientific research, technical
            documentation and industry insights that accelerate
            innovation across academia and enterprise.
          </p>

        </motion.div>

        {/* Publication Cards */}

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {publications.map((item, index) => (

            <motion.div
              key={item.title}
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

                {/* Top Accent */}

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
                  {item.icon}
                </div>

                <h3
                  className="
                    text-2xl
                    font-bold
                    text-slate-900
                  "
                >
                  {item.title}
                </h3>

                <p
                  className="
                    mt-5
                    text-[16px]
                    leading-8
                    text-slate-600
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
                    border-blue-200
                    bg-blue-50
                    px-4
                    py-2
                    text-sm
                    font-semibold
                    text-blue-700
                  "
                >
                  {item.badge}
                </div>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default Publications;