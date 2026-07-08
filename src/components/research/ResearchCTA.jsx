import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaFlask,
} from "react-icons/fa";

const ResearchCTA = () => {
  return (
    <section className="relative overflow-hidden py-28">

      {/* Background */}

      <div
        className="
          absolute
          inset-0
          bg-gradient-to-br
          from-[#002B7F]
          via-[#0A4CC9]
          to-[#001B4D]
        "
      />

      <div
        className="
          absolute
          -left-20
          top-0
          h-96
          w-96
          rounded-full
          bg-white/10
          blur-[140px]
        "
      />

      <div
        className="
          absolute
          -right-20
          bottom-0
          h-96
          w-96
          rounded-full
          bg-[#C8A44D]/20
          blur-[140px]
        "
      />

      <div className="relative mx-auto max-w-[1400px] px-6 lg:px-10">

        <motion.div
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
            duration: .7,
          }}
          className="
            overflow-hidden
            rounded-[36px]
            border
            border-white/10
            bg-white/10
            p-10
            backdrop-blur-xl
            lg:p-16
          "
        >

          <div className="grid items-center gap-12 lg:grid-cols-2">

            {/* Left */}

            <div>

              <div
                className="
                  inline-flex
                  items-center
                  gap-3
                  rounded-full
                  border
                  border-white/20
                  bg-white/10
                  px-5
                  py-2
                  text-sm
                  font-semibold
                  uppercase
                  tracking-[0.2em]
                  text-white
                "
              >
                <FaFlask />

                Research Collaboration
              </div>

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
                Let's Build The
                <span className="block text-[#F6D87A]">
                  Future Together
                </span>
              </h2>

              <p
                className="
                  mt-8
                  max-w-2xl
                  text-lg
                  leading-8
                  text-blue-100
                "
              >
                We collaborate with universities,
                hospitals, enterprises, startups,
                government organizations and research
                institutions to develop next-generation
                technologies that create meaningful impact.
              </p>

            </div>

            {/* Right */}

            <div
              className="
                flex
                flex-col
                gap-6
                lg:items-end
              "
            >

              <Link
                to="/contact"
                className="
                  group
                  inline-flex
                  items-center
                  gap-4
                  rounded-2xl
                  bg-white
                  px-8
                  py-5
                  text-lg
                  font-bold
                  text-[#003A99]
                  shadow-2xl
                  transition-all
                  duration-300
                  hover:scale-105
                "
              >
                Start Research Partnership

                <FaArrowRight
                  className="
                    transition-transform
                    duration-300
                    group-hover:translate-x-2
                  "
                />

              </Link>

              <Link
                to="/solutions"
                className="
                  group
                  inline-flex
                  items-center
                  gap-4
                  rounded-2xl
                  border
                  border-white/30
                  bg-white/10
                  px-8
                  py-5
                  text-lg
                  font-semibold
                  text-white
                  backdrop-blur-xl
                  transition-all
                  duration-300
                  hover:bg-white/20
                "
              >
                Explore Our Solutions

                <FaArrowRight
                  className="
                    transition-transform
                    duration-300
                    group-hover:translate-x-2
                  "
                />

              </Link>

            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
};

export default ResearchCTA;