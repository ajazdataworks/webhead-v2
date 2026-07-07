import { motion } from "framer-motion";
import {
  FaUsers,
  FaBuilding,
  FaChartLine,
  FaArrowRight,
} from "react-icons/fa";

const pillars = [
  {
    icon: <FaUsers />,
    title: "Workforce Upskilling",
    description:
      "Empower employees with future-ready technical and digital skills through customized learning journeys.",
  },
  {
    icon: <FaBuilding />,
    title: "Enterprise Solutions",
    description:
      "Tailored corporate learning programs aligned with organizational goals, technologies and business objectives.",
  },
  {
    icon: <FaChartLine />,
    title: "Business Impact",
    description:
      "Drive innovation, improve productivity and accelerate digital transformation across your organization.",
  },
];

const CorporateTraining = () => {
  return (
    <section className="relative overflow-hidden bg-slate-950 py-28">

      {/* Background */}

      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900" />

      <div className="absolute -left-24 top-0 h-96 w-96 rounded-full bg-blue-600/15 blur-[150px]" />

      <div className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-[#C8A44D]/10 blur-[150px]" />

      <div className="relative mx-auto flex max-w-[1450px] flex-col items-center gap-20 px-6 lg:flex-row lg:px-10">

        {/* Left */}

        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .8 }}
          className="flex-1"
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
              tracking-[0.25em]
              text-[#F6D87A]
            "
          >
            Corporate Learning
          </span>

          <h2
            className="
              mt-8
              text-5xl
              font-black
              leading-tight
              tracking-[-0.03em]
              text-white
            "
          >
            Upskill Your Workforce
            <span className="block text-blue-300">
              Drive Digital Transformation
            </span>
          </h2>

          <p
            className="
              mt-8
              max-w-2xl
              text-lg
              leading-8
              text-slate-300
            "
          >
            We partner with enterprises, universities and government
            organizations to design customized workforce development
            programs that build future-ready teams equipped for
            emerging technologies.
          </p>

          {/* Highlights */}

          <div className="mt-10 space-y-4">

            {[
              "Customized Enterprise Curriculum",
              "Leadership & Executive Workshops",
              "AI & Digital Transformation Programs",
              "On-site & Virtual Corporate Delivery",
            ].map((item) => (

              <div
                key={item}
                className="flex items-center gap-4"
              >

                <div className="h-3 w-3 rounded-full bg-[#C8A44D]" />

                <span className="text-lg text-slate-200">
                  {item}
                </span>

              </div>

            ))}

          </div>

          {/* CTA */}

          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: .98 }}
            className="
              group
              mt-12
              flex
              items-center
              gap-3
              rounded-2xl
              bg-gradient-to-r
              from-[#003A99]
              to-[#0A4CC9]
              px-8
              py-4
              font-semibold
              text-white
              shadow-[0_20px_60px_rgba(29,78,216,.30)]
            "
          >

            Request Corporate Proposal

            <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />

          </motion.button>

        </motion.div>

        {/* Right */}

        <div className="grid flex-1 gap-8">

          {pillars.map((pillar, index) => (

            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: .6,
                delay: index * .12,
              }}
              whileHover={{
                x: 10,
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

                <div className="flex items-start gap-6">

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
                    "
                  >
                    {pillar.icon}
                  </div>

                  <div>

                    <h3 className="text-2xl font-bold text-white">
                      {pillar.title}
                    </h3>

                    <p
                      className="
                        mt-4
                        text-[17px]
                        leading-8
                        text-slate-300
                      "
                    >
                      {pillar.description}
                    </p>

                  </div>

                </div>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default CorporateTraining;