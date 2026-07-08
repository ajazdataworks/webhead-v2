import { motion } from "framer-motion";
import {
  FaRocket,
  FaLaptopCode,
  FaBrain,
  FaGraduationCap,
  FaGlobeAsia,
  FaFlagCheckered,
} from "react-icons/fa";

const timeline = [
  {
    year: "2022",
    icon: <FaRocket />,
    title: "Foundation",
    description:
      "Webhead Technologies was established with the vision of delivering innovative software solutions and empowering businesses through technology.",
  },
  {
    year: "2023",
    icon: <FaLaptopCode />,
    title: "Software Development",
    description:
      "Expanded into enterprise software development, cloud applications and customized digital transformation services.",
  },
  {
    year: "2024",
    icon: <FaGraduationCap />,
    title: "Training & Upskilling",
    description:
      "Launched professional training programs in Data Analytics, AI, Cloud Computing and emerging technologies.",
  },
  {
    year: "2025",
    icon: <FaBrain />,
    title: "AI & Research",
    description:
      "Established dedicated Artificial Intelligence and Research initiatives focusing on enterprise innovation and intelligent automation.",
  },
  {
    year: "2026",
    icon: <FaGlobeAsia />,
    title: "Global Expansion",
    description:
      "Strengthening collaborations with academia, healthcare organizations and global technology partners.",
  },
  {
    year: "Future",
    icon: <FaFlagCheckered />,
    title: "Vision Ahead",
    description:
      "Building next-generation AI platforms, enterprise ecosystems and globally impactful research-driven innovations.",
  },
];

const Timeline = () => {
  return (
    <section className="relative overflow-hidden bg-white py-28">

      {/* Background */}

      <div className="absolute inset-0 bg-gradient-to-b from-white via-slate-50 to-white" />

      <div className="absolute -left-24 top-0 h-80 w-80 rounded-full bg-blue-200/20 blur-[120px]" />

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
            Our Journey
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
            Milestones That
            <span className="block text-blue-700">
              Define Our Growth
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
            Every milestone reflects our commitment to innovation,
            research excellence and creating long-term value for our
            clients and communities.
          </p>

        </motion.div>

        {/* Timeline */}

        <div className="relative mt-24">

          {/* Vertical Line */}

          <div
            className="
              absolute
              left-6
              top-0
              hidden
              h-full
              w-1
              rounded-full
              bg-gradient-to-b
              from-[#1D4ED8]
              via-[#3B82F6]
              to-[#C8A44D]
              lg:block
            "
          />

          <div className="space-y-10">

            {timeline.map((item, index) => (

              <motion.div
                key={item.title}
                initial={{
                  opacity: 0,
                  x: index % 2 === 0 ? -40 : 40,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  duration: .6,
                  delay: index * .08,
                }}
                className="
                  relative
                  flex
                  flex-col
                  gap-6
                  rounded-[30px]
                  border
                  border-slate-200
                  bg-white
                  p-8
                  shadow-[0_20px_60px_rgba(15,23,42,.08)]
                  lg:ml-20
                  lg:flex-row
                  lg:items-center
                "
              >

                {/* Timeline Dot */}

                <div
                  className="
                    absolute
                    -left-[62px]
                    hidden
                    lg:flex
                    h-12
                    w-12
                    items-center
                    justify-center
                    rounded-full
                    bg-gradient-to-br
                    from-blue-600
                    to-blue-800
                    text-white
                    shadow-xl
                  "
                >
                  {item.icon}
                </div>

                {/* Mobile Icon */}

                <div
                  className="
                    flex
                    h-16
                    w-16
                    items-center
                    justify-center
                    rounded-2xl
                    bg-gradient-to-br
                    from-blue-600
                    to-blue-800
                    text-3xl
                    text-white
                    lg:hidden
                  "
                >
                  {item.icon}
                </div>

                {/* Year */}

                <div
                  className="
                    min-w-[120px]
                    text-3xl
                    font-black
                    text-blue-700
                  "
                >
                  {item.year}
                </div>

                {/* Content */}

                <div>

                  <h3 className="text-2xl font-bold text-slate-900">
                    {item.title}
                  </h3>

                  <p
                    className="
                      mt-4
                      text-[16px]
                      leading-8
                      text-slate-600
                    "
                  >
                    {item.description}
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

export default Timeline;