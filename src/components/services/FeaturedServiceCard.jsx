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
      className="relative rounded-[34px]"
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
          min-h-[480px]
          lg:min-h-[450px]
          p-8
          md:p-10
          lg:p-12
          shadow-[0_30px_80px_rgba(0,40,140,.35)]
        "
      >

        {/* Background Glow */}

        <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-cyan-400/10 blur-[120px]" />

        <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-blue-400/20 blur-[120px]" />

        {/* Grid Pattern */}

        <div
          className="
            absolute
            inset-0
            opacity-[0.05]
            bg-[linear-gradient(rgba(255,255,255,.35)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.35)_1px,transparent_1px)]
            bg-[size:32px_32px]
          "
        />

     {/* ================= AI BACKGROUND ARTWORK ================= */}

        <motion.div
          className="
            absolute
            inset-0
            pointer-events-none
            overflow-hidden
          "
         animate={{y: [0, -6, 0],
        scale: [1, 1.02, 1],
        }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {/* Large Glow */}

          <div
            className="
              absolute
              right-[-100px]
              top-1/2
              -translate-y-1/2
              w-[520px]
              h-[520px]
              rounded-full
              bg-cyan-300/20
              blur-[120px]
            "
          />

          {/* Brain Background */}

          <img
            src={BrainIllustration}
            alt="AI Brain"
            draggable={false}
            className="
              absolute
            left-1/2
            top-1/2
            -translate-x-1/2
            -translate-y-1/2
              w-[520px]
              xl:w-[500px]
              object-contain
              opacity-60
              brightness-125
              contrast-150
              saturate-150
              select-none
              drop-shadow-[0_0_100px_rgba(34,211,238,.9)]
            "
          />
        </motion.div>

        {/* Main Layout */}

       <div
  className="
    relative
    z-20
    flex
    flex-col
    justify-between
    h-full
  "
>

       {/* ================= LEFT CONTENT ================= */}

          <div className="flex-1 max-w-[600px] flex flex-col justify-between h-full">

            <div>

              <span
                className="
                  inline-flex
                  items-center
                  rounded-full
                  bg-[#F6B51D]
                  px-5
                  py-2
                  text-xs
                  font-bold
                  tracking-[0.18em]
                  uppercase
                  text-slate-900
                "
              >
                ★ FLAGSHIP SOLUTION
              </span>

              <h2
                className="
                  mt-8
                  text-4xl
                  md:text-5xl
                  xl:text-6xl
                  font-black
                  leading-[1.05]
                  text-white
                "
              >
                AI &
                <br />
                Intelligent
                <br />
                Automation
              </h2>

              <div className="mt-6 h-1 w-28 rounded-full bg-[#F6B51D]" />

              <p
                className="
                  mt-8
                  max-w-[520px]
                  text-lg
                  leading-8
                  text-blue-100
                "
              >
                Transform your business with AI-powered solutions,
                intelligent automation, machine learning,
                conversational AI, predictive analytics, intelligent
                workflows and enterprise-grade digital transformation
                that enhances customer experiences, improves
                operational efficiency and accelerates sustainable
                business growth.
              </p>

            </div>

            {/* Buttons */}

            <div className="mt-12 flex flex-wrap gap-4">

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
                  transition-all
                  duration-300
                  hover:scale-105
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
                  px-7
                  py-4
                  font-semibold
                  text-white
                  backdrop-blur-md
                  transition-all
                  duration-300
                  hover:bg-white/10
                "
              >
                Learn More
              </button>

            </div>

          </div>

   

        </div>

      </div>

    </motion.div>
  );
};

export default FeaturedServiceCard;