import { motion } from "framer-motion";
import {
  FaProjectDiagram,
  FaBuilding,
  FaUsers,
  FaAward,
} from "react-icons/fa";

const stats = [
  {
    icon: FaProjectDiagram,
    value: "250+",
    title: "Projects Delivered",
    description: "Enterprise software, AI and cloud solutions successfully implemented.",
  },
  {
    icon: FaBuilding,
    value: "18+",
    title: "Industries Served",
    description: "Digital transformation across multiple business sectors worldwide.",
  },
  {
    icon: FaUsers,
    value: "98%",
    title: "Client Satisfaction",
    description: "Long-term partnerships built on trust, innovation and measurable results.",
  },
  {
    icon: FaAward,
    value: "24×7",
    title: "Technical Support",
    description: "Continuous monitoring, maintenance and enterprise-grade support services.",
  },
];

const IndustryStats = () => {
  return (
    <section className="relative overflow-hidden bg-white py-28">

      {/* Background Glow */}

      <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-blue-100/30 blur-[130px]" />

      <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-[#C8A44D]/10 blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-20 max-w-4xl text-center"
        >
          <span
            className="
              inline-flex
              rounded-full
              bg-blue-50
              px-5
              py-2
              text-sm
              font-bold
              uppercase
              tracking-[0.22em]
              text-blue-700
            "
          >
            BUSINESS IMPACT
          </span>

          <h2
            className="
              mt-7
              text-4xl
              md:text-5xl
              font-black
              tracking-[-0.03em]
              text-slate-900
            "
          >
            Delivering Measurable
            <span className="block text-blue-700">
              Results Across Industries
            </span>
          </h2>

          <p
            className="
              mt-7
              text-lg
              leading-9
              text-slate-600
            "
          >
            Every engagement is focused on innovation, scalability,
            security and long-term business value.
          </p>
        </motion.div>

        {/* Statistics Grid */}

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">

          {stats.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                whileHover={{
                  y: -8,
                }}
                className="
                  group
                  relative
                  overflow-hidden
                  rounded-[30px]
                  border
                  border-slate-200
                  bg-white
                  p-8
                  shadow-[0_18px_45px_rgba(15,23,42,.08)]
                  transition-all
                  duration-500
                  hover:border-blue-300
                  hover:shadow-[0_35px_80px_rgba(37,99,235,.16)]
                "
              >

                {/* Accent */}

                <div
                  className="
                    absolute
                    left-8
                    top-0
                    h-1
                    w-20
                    rounded-full
                    bg-gradient-to-r
                    from-[#1D4ED8]
                    to-[#C8A44D]
                  "
                />

                {/* Icon */}

                <div
                  className="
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
                    group-hover:-rotate-6
                    group-hover:bg-blue-700
                    group-hover:text-white
                  "
                >
                  <Icon />
                </div>

                {/* Number */}

                <h3
                  className="
                    mt-8
                    text-5xl
                    font-black
                    text-blue-700
                  "
                >
                  {item.value}
                </h3>

                {/* Title */}

                <h4
                  className="
                    mt-4
                    text-xl
                    font-bold
                    text-slate-900
                  "
                >
                  {item.title}
                </h4>

                {/* Description */}

                <p
                  className="
                    mt-4
                    text-[16px]
                    leading-7
                    text-slate-600
                  "
                >
                  {item.description}
                </p>

              </motion.div>
            );
          })}

        </div>

      </div>

    </section>
  );
};

export default IndustryStats;