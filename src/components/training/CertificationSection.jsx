import { motion } from "framer-motion";
import {
  FaMicrosoft,
  FaAws,
  FaGoogle,
  FaDocker,
  FaPython,
  FaReact,
  FaJava,
  FaNodeJs,
} from "react-icons/fa";

const certifications = [
  {
    name: "Microsoft",
    icon: <FaMicrosoft />,
  },
  {
    name: "AWS",
    icon: <FaAws />,
  },
  {
    name: "Google Cloud",
    icon: <FaGoogle />,
  },
  {
    name: "Docker",
    icon: <FaDocker />,
  },
  {
    name: "Python",
    icon: <FaPython />,
  },
  {
    name: "React",
    icon: <FaReact />,
  },
  {
    name: "Java",
    icon: <FaJava />,
  },
  {
    name: "Node.js",
    icon: <FaNodeJs />,
  },
];

const CertificationSection = () => {
  return (
    <section className="relative overflow-hidden bg-slate-900 py-28">

      {/* Background */}

      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900" />

      <div className="absolute -left-20 top-0 h-80 w-80 rounded-full bg-blue-600/20 blur-[140px]" />

      <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-[#C8A44D]/15 blur-[140px]" />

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
            Industry Certifications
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
            Learn Skills That
            <span className="block text-blue-300">
              Global Industries Demand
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
            Our curriculum aligns with globally recognized
            technologies, platforms and certification pathways
            trusted by leading enterprises worldwide.
          </p>

        </motion.div>

        {/* Certification Grid */}

        <div className="mt-20 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

          {certifications.map((item, index) => (

            <motion.div
              key={item.name}
              initial={{
                opacity: 0,
                y: 30,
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
                y: -8,
                scale: 1.03,
              }}
              className="group"
            >

              <div
                className="
                  relative
                  overflow-hidden
                  rounded-[28px]
                  border
                  border-white/10
                  bg-white/5
                  p-8
                  text-center
                  backdrop-blur-xl
                  transition-all
                  duration-300
                  hover:border-blue-400/40
                  hover:bg-white/10
                "
              >

                {/* Glow */}

                <div
                  className="
                    absolute
                    -right-10
                    -top-10
                    h-28
                    w-28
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
                    mx-auto
                    flex
                    h-20
                    w-20
                    items-center
                    justify-center
                    rounded-2xl
                    bg-gradient-to-br
                    from-white/10
                    to-blue-500/20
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
                    text-xl
                    font-bold
                    text-white
                  "
                >
                  {item.name}
                </h3>

                <p
                  className="
                    mt-3
                    text-sm
                    leading-6
                    text-slate-400
                  "
                >
                  Industry-recognized learning pathway
                </p>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default CertificationSection;