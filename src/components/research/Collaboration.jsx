import { motion } from "framer-motion";
import {
  FaUniversity,
  FaHospital,
  FaBuilding,
  FaGlobe,
  FaRocket,
  FaHandshake,
} from "react-icons/fa";

const partners = [
  {
    icon: <FaUniversity />,
    title: "Universities",
    description:
      "Partnering with academic institutions to advance interdisciplinary research, innovation and talent development.",
  },
  {
    icon: <FaHospital />,
    title: "Healthcare Institutions",
    description:
      "Collaborating with hospitals and healthcare providers to build AI-driven clinical and medical solutions.",
  },
  {
    icon: <FaBuilding />,
    title: "Government",
    description:
      "Supporting digital governance, smart infrastructure and public-sector innovation initiatives.",
  },
  {
    icon: <FaRocket />,
    title: "Startups",
    description:
      "Accelerating emerging technology ventures through mentorship, research support and innovation programs.",
  },
  {
    icon: <FaGlobe />,
    title: "Global Enterprises",
    description:
      "Delivering enterprise research partnerships focused on AI, cloud computing and digital transformation.",
  },
  {
    icon: <FaHandshake />,
    title: "Research Institutes",
    description:
      "Working alongside national and international research organizations to solve complex scientific challenges.",
  },
];

const Collaboration = () => {
  return (
    <section className="relative overflow-hidden bg-slate-950 py-28">

      {/* Background */}

      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900" />

      <div className="absolute -left-20 top-0 h-96 w-96 rounded-full bg-blue-600/20 blur-[140px]" />

      <div className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-[#C8A44D]/10 blur-[140px]" />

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
              tracking-[0.25em]
              text-[#F6D87A]
            "
          >
            Collaboration Network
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
            Innovation Through
            <span className="block text-blue-300">
              Strategic Partnerships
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
            Meaningful collaboration accelerates research,
            transforms ideas into impact and enables solutions
            that address real-world challenges.
          </p>

        </motion.div>

        {/* Cards */}

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {partners.map((partner, index) => (

            <motion.div
              key={partner.title}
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
                  {partner.icon}
                </div>

                <h3 className="text-2xl font-bold text-white">
                  {partner.title}
                </h3>

                <p
                  className="
                    mt-5
                    text-[16px]
                    leading-8
                    text-slate-300
                  "
                >
                  {partner.description}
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
                  Strategic Partnership
                </div>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default Collaboration;