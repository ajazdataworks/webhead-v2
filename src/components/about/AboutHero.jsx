import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaBuilding,
  FaGlobe,
  FaBrain,
} from "react-icons/fa";

const AboutHero = () => {
  return (
    <section className="relative overflow-hidden bg-slate-950 pt-40 pb-28">

      {/* Background */}

      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900" />

      <div className="absolute -left-20 top-0 h-96 w-96 rounded-full bg-blue-600/20 blur-[150px]" />

      <div className="absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-[#C8A44D]/10 blur-[150px]" />

      <div className="relative mx-auto max-w-[1450px] px-6 lg:px-10">

        <div className="grid items-center gap-20 lg:grid-cols-2">

          {/* Left */}

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: .8 }}
          >

            <span
              className="
                inline-flex
                items-center
                gap-3
                rounded-full
                border
                border-[#C8A44D]/30
                bg-[#C8A44D]/10
                px-5
                py-2
                text-sm
                font-semibold
                uppercase
                tracking-[0.2em]
                text-[#F6D87A]
              "
            >
              About Webhead Technologies
            </span>

            <h1
              className="
                mt-8
                text-6xl
                font-black
                leading-tight
                tracking-[-0.04em]
                text-white
              "
            >
              Engineering
              <span className="block text-blue-300">
                Intelligent
              </span>
              Digital Futures
            </h1>

            <p
              className="
                mt-8
                max-w-2xl
                text-lg
                leading-9
                text-slate-300
              "
            >
              Webhead Technologies delivers enterprise AI,
              intelligent automation, research-driven innovation,
              workforce development and digital transformation
              solutions that empower organizations worldwide.
            </p>

            <div className="mt-12 flex flex-wrap gap-5">

              <Link
                to="/contact"
                className="
                  group
                  inline-flex
                  items-center
                  gap-3
                  rounded-2xl
                  bg-gradient-to-r
                  from-[#003A99]
                  to-[#0A4CC9]
                  px-8
                  py-5
                  font-semibold
                  text-white
                  shadow-xl
                  transition-all
                  duration-300
                  hover:scale-105
                "
              >
                Contact Us

                <FaArrowRight className="transition-transform group-hover:translate-x-2" />

              </Link>

              <Link
                to="/solutions"
                className="
                  inline-flex
                  items-center
                  rounded-2xl
                  border
                  border-white/20
                  bg-white/10
                  px-8
                  py-5
                  font-semibold
                  text-white
                  backdrop-blur-xl
                  transition
                  hover:bg-white/20
                "
              >
                Explore Solutions
              </Link>

            </div>

          </motion.div>

          {/* Right */}

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: .8 }}
            className="relative"
          >

            <div
              className="
                rounded-[36px]
                border
                border-white/10
                bg-white/5
                p-10
                backdrop-blur-xl
              "
            >

              <div className="grid gap-8">

                <div className="flex items-center gap-5">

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
                    <FaBrain />
                  </div>

                  <div>

                    <h3 className="text-2xl font-bold text-white">
                      AI & Innovation
                    </h3>

                    <p className="mt-2 text-slate-300">
                      Enterprise-grade Artificial Intelligence solutions.
                    </p>

                  </div>

                </div>

                <div className="h-px bg-white/10" />

                <div className="flex items-center gap-5">

                  <div
                    className="
                      flex
                      h-16
                      w-16
                      items-center
                      justify-center
                      rounded-2xl
                      bg-gradient-to-br
                      from-[#C8A44D]
                      to-[#E8B74C]
                      text-3xl
                      text-white
                    "
                  >
                    <FaBuilding />
                  </div>

                  <div>

                    <h3 className="text-2xl font-bold text-white">
                      Enterprise Solutions
                    </h3>

                    <p className="mt-2 text-slate-300">
                      Secure, scalable and intelligent digital platforms.
                    </p>

                  </div>

                </div>

                <div className="h-px bg-white/10" />

                <div className="flex items-center gap-5">

                  <div
                    className="
                      flex
                      h-16
                      w-16
                      items-center
                      justify-center
                      rounded-2xl
                      bg-gradient-to-br
                      from-blue-700
                      to-slate-900
                      text-3xl
                      text-white
                    "
                  >
                    <FaGlobe />
                  </div>

                  <div>

                    <h3 className="text-2xl font-bold text-white">
                      Global Vision
                    </h3>

                    <p className="mt-2 text-slate-300">
                      Delivering innovation for organizations worldwide.
                    </p>

                  </div>

                </div>

              </div>

            </div>

          </motion.div>

        </div>

      </div>

    </section>
  );
};

export default AboutHero;