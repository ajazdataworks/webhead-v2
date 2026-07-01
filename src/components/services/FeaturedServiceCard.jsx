// src/components/services/FeaturedServiceCard.jsx

import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";
import BrainIllustration from "../../assets/illustrations/ai-brain.png";

const FeaturedServiceCard = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      whileHover={{ y: -6 }}
      className="relative overflow-hidden rounded-[34px]"
    >
      <div
        className="
          relative
          overflow-hidden
          rounded-[34px]
          bg-gradient-to-br
          from-[#003A99]
          via-[#0A4CC9]
          to-[#001F66]
          p-8
          md:p-10
          lg:p-12
          min-h-[460px]
          shadow-[0_35px_90px_rgba(0,40,140,0.35)]
        "
      >
        {/* Background Glow */}
        <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-cyan-300/20 blur-[120px]" />

        <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-blue-400/20 blur-[120px]" />

        {/* Grid Pattern */}
        <div
          className="
            absolute
            inset-0
            opacity-[0.06]
            bg-[linear-gradient(rgba(255,255,255,.35)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.35)_1px,transparent_1px)]
            bg-[size:32px_32px]
          "
        />

        {/* Main Layout */}
        <div
          className="
            relative
            z-20
            grid
            lg:grid-cols-[1.2fr_0.8fr]
            gap-10
            items-center
            h-full
          "
        >
          {/* LEFT CONTENT */}

          <div className="max-w-[470px]">

            {/* Badge */}

            <span
              className="
                inline-flex
                items-center
                gap-2
                rounded-full
                bg-[#F6B51D]
                px-5
                py-2
                text-xs
                font-bold
                uppercase
                tracking-[0.18em]
                text-slate-900
              "
            >
              ★ FLAGSHIP SOLUTION
            </span>

            {/* Heading */}

            <h2
              className="
                mt-8
                text-4xl
                md:text-5xl
                xl:text-6xl
                font-black
                leading-tight
                text-white
              "
            >
              AI &
              <br />
              Intelligent
              <br />
              Automation
            </h2>

            {/* Gold Divider */}

            <div className="mt-6 h-1 w-28 rounded-full bg-[#F6B51D]" />

            {/* Description */}

            <p
              className="
                mt-7
                text-lg
                leading-8
                text-blue-100
              "
            >
              Transform your business with AI-powered solutions,
              intelligent automation, machine learning, predictive
              analytics, and data-driven insights that improve
              productivity, reduce operational costs, and accelerate
              digital transformation across every department.
            </p>
            {/* Buttons */}

            <div className="mt-10 flex flex-wrap gap-4">
              <button
                className="
                  flex
                  items-center
                  gap-3
                  rounded-xl
                  bg-white
                  px-7
                  py-4
                  font-semibold
                  text-blue-800
                  shadow-lg
                  transition-all
                  duration-300
                  hover:scale-105
                  hover:shadow-2xl
                "
              >
                Explore Solution
                <FaArrowRight />
              </button>

              <button
                className="
                  rounded-xl
                  border
                  border-white/30
                  bg-white/5
                  backdrop-blur-md
                  px-7
                  py-4
                  font-semibold
                  text-white
                  transition-all
                  duration-300
                  hover:bg-white/10
                  hover:border-white/50
                "
              >
                Learn More
              </button>
            </div>

          </div>

          {/* RIGHT SIDE - AI BRAIN */}

          <div className="relative flex items-center justify-center">

            {/* Large Glow */}

            <div className="absolute h-[340px] w-[340px] rounded-full bg-cyan-300/20 blur-[120px]" />

            {/* Secondary Glow */}

            <div className="absolute h-[250px] w-[250px] rounded-full bg-blue-400/20 blur-[80px]" />

            <motion.img
              src={BrainIllustration}
              alt="Artificial Intelligence"
              draggable={false}
              animate={{
                y: [0, -12, 0],
                rotate: [0, 1.5, 0, -1.5, 0],
                scale: [1, 1.02, 1],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="
                relative
                z-10
                w-[220px]
                sm:w-[260px]
                md:w-[300px]
                lg:w-[330px]
                xl:w-[360px]
                object-contain
                select-none
                drop-shadow-[0_0_50px_rgba(80,220,255,.95)]
              "
            />

            {/* Floating Dots */}

            <motion.div
              animate={{
                y: [0, -12, 0],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
              }}
              className="
                absolute
                top-10
                right-10
                h-3
                w-3
                rounded-full
                bg-cyan-300
                shadow-[0_0_20px_#7DD3FC]
              "
            />

            <motion.div
              animate={{
                y: [0, 12, 0],
                opacity: [1, 0.4, 1],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
              }}
              className="
                absolute
                bottom-12
                left-8
                h-2.5
                w-2.5
                rounded-full
                bg-blue-200
                shadow-[0_0_18px_#BFDBFE]
              "
            />

          </div>

        </div>

      </div>

    </motion.div>
  );
};

export default FeaturedServiceCard;