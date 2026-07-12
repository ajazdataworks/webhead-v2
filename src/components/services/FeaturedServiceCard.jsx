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
    rounded-[36px]
    border
    border-white/10
    bg-gradient-to-br
    from-[#07152F]
    via-[#0B2F78]
    via-45%
    to-[#06132D]
    min-h-[470px]
    lg:min-h-[445px]
    p-8
    md:p-10
    lg:p-12
    backdrop-blur-2xl
    shadow-[0_40px_110px_rgba(0,0,0,.42)]
  "
>
<div
  className="
    absolute
    top-0
    left-0
    h-px
    w-full
    bg-gradient-to-r
    from-transparent
    via-[#F4D06F]
    to-transparent
  "
/>
<div
  className="
    pointer-events-none
    absolute
    inset-[1px]
    rounded-[34px]
    border
    border-white/5
  "
/>

<div
  className="
    pointer-events-none
    absolute
    inset-0
    bg-gradient-to-br
    from-white/6
    via-transparent
    to-transparent
    opacity-70
  "
/>

<div
  className="
    absolute
    -left-24
    bottom-[-60px]
    h-[260px]
    w-[260px]
    rounded-full
    bg-[#2563EB]/12
    blur-[130px]
  "
/>
<div
  className="
    absolute
    right-[-80px]
    top-[-80px]
    h-[240px]
    w-[240px]
    rounded-full
    bg-[#F4D06F]/10
    blur-[120px]
  "
/>
  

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
    right-[-60px]
    top-[45%]
    -translate-y-1/2
    w-[420px]
    h-[420px]
    rounded-full
    bg-[#2563EB]/16
    blur-[140px]
  "
/>
          {/* Brain Background */}

        <img
  src={BrainIllustration}
  alt="AI Brain"
  draggable={false}
  className="
    absolute
    right-[-20px]
    top-[46%]
    -translate-y-1/2

    w-[380px]
    xl:w-[410px]

    object-contain

    opacity-38

    brightness-125
    contrast-115
    saturate-110
    select-none
    drop-shadow-[0_0_60px_rgba(37,99,235,.45)]
  "
/>
        </motion.div>

        {/* Main Layout */}

     <div
  className="
    relative
    z-20
    flex
    h-full
    items-center
  "
>

       {/* ================= LEFT CONTENT ================= */}

          <div className="flex-1 max-w-[500px] flex flex-col justify-between h-full">

            <div>

            <span
  className="
    inline-flex
    items-center
    gap-2
    rounded-full

    border
    border-[#F4D06F]/30

    bg-white/10
    backdrop-blur-xl

    px-5
    py-2.5

    text-[11px]
    font-bold
    uppercase
    tracking-[0.22em]

    text-[#F4D06F]

    shadow-[0_10px_35px_rgba(244,208,111,.08)]
  "
>
  ★
  FLAGSHIP SOLUTION
</span>

              <h2
                className="
                  mt-8
                  text-4xl
                  md:text-5xl
                  xl:text-6xl
                  font-black
                  leading-[1.05]
                  bg-gradient-to-r
                  from-white
                  via-white
                  to-[#E8F1FF]
                  bg-clip-text
                  text-transparent
                "
              >
                AI &
                <br />
                Intelligent
                <br />
                Automation
              </h2>

              <div className="
  mt-6
  h-1
  w-28
  rounded-full
  bg-gradient-to-r
  from-[#F4D06F]
  to-[#C8A44D]
" />

              <p
                className="
                  mt-8
                  max-w-[520px]
                  text-lg
                  leading-8
                  text-blue-100/90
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
                 bg-gradient-to-r
                from-[#F4D06F]
                to-[#C8A44D]
                  px-7
                  py-4
                  font-semibold
                 text-[#06132D]
                  transition-all
                  duration-300
                hover:-translate-y-1
                hover:shadow-[0_20px_45px_rgba(244,208,111,.30)]
                "
              >
                Explore Solution
                <FaArrowRight />
              </button>

              <button
               className="
rounded-xl
border
border-white/15
bg-white/10
backdrop-blur-xl
px-7
py-4
font-semibold
text-white
transition-all
duration-300
hover:border-[#F4D06F]/35
hover:bg-white/15
hover:-translate-y-1
"
              >
                Learn More
              </button>

            </div>

          </div>

   

        </div>
        <div
  className="
    absolute
    bottom-0
    left-0
    h-px
    w-full
    bg-gradient-to-r
    from-transparent
    via-[#F4D06F]
    to-transparent
  "
/>

      </div>

    </motion.div>
  );
};

export default FeaturedServiceCard;