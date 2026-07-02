import { motion } from "framer-motion";
import { FaArrowRight, FaPhoneAlt } from "react-icons/fa";

const IndustriesCTA = () => {
  return (
    <section className="relative overflow-hidden py-28">

      {/* Background */}

      <div
        className="
          absolute
          inset-0
          bg-gradient-to-br
          from-[#003A99]
          via-[#0A4CC9]
          to-[#001F66]
        "
      />

      {/* Glow */}

      <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-cyan-400/20 blur-[140px]" />

      <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-[#C8A44D]/20 blur-[140px]" />

      {/* Grid */}

      <div
        className="
          absolute
          inset-0
          opacity-[0.05]
          bg-[linear-gradient(rgba(255,255,255,.35)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.35)_1px,transparent_1px)]
          bg-[size:34px_34px]
        "
      />

      <div className="relative z-20 mx-auto max-w-7xl px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="
            rounded-[36px]
            border
            border-white/10
            bg-white/5
            p-12
            backdrop-blur-xl
            shadow-[0_30px_80px_rgba(0,0,0,.20)]
            lg:p-16
          "
        >

          <div
            className="
              flex
              flex-col
              items-center
              justify-between
              gap-12
              lg:flex-row
            "
          >

            {/* Left */}

            <div className="max-w-3xl">

              <span
                className="
                  inline-flex
                  rounded-full
                  bg-[#F6B51D]
                  px-5
                  py-2
                  text-xs
                  font-bold
                  uppercase
                  tracking-[0.22em]
                  text-slate-900
                "
              >
                START YOUR DIGITAL TRANSFORMATION
              </span>

              <h2
                className="
                  mt-8
                  text-4xl
                  font-black
                  leading-tight
                  text-white
                  md:text-5xl
                "
              >
                Ready to Transform
                <span className="block text-[#F6D87A]">
                  Your Industry?
                </span>
              </h2>

              <p
                className="
                  mt-8
                  text-lg
                  leading-9
                  text-blue-100
                "
              >
                Partner with Webhead Technologies to build secure,
                scalable and AI-powered digital solutions tailored
                to your industry's unique challenges and future
                growth.
              </p>

            </div>

            {/* Right */}

            <div className="flex flex-col gap-5">

              <button
                className="
                  flex
                  items-center
                  justify-center
                  gap-3
                  rounded-xl
                  bg-white
                  px-8
                  py-4
                  font-semibold
                  text-blue-800
                  transition-all
                  duration-300
                  hover:scale-105
                "
              >
                Schedule Consultation

                <FaArrowRight />
              </button>

              <button
                className="
                  flex
                  items-center
                  justify-center
                  gap-3
                  rounded-xl
                  border
                  border-white/30
                  bg-white/5
                  px-8
                  py-4
                  font-semibold
                  text-white
                  backdrop-blur-md
                  transition-all
                  duration-300
                  hover:bg-white/10
                "
              >
                <FaPhoneAlt />

                Contact Our Experts
              </button>

            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
};

export default IndustriesCTA;