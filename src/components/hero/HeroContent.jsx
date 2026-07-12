import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";

const HeroContent = () => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      className="max-w-[620px]"
    >
      {/* Premium Badge */}

     <div
  className="
    inline-flex
    items-center
    rounded-full
    border
    border-[#4F7DFF]/40
    bg-white/10
    backdrop-blur-xl
    px-7
    py-3
    text-[11px]
    font-semibold
    uppercase
    tracking-[0.22em]
    text-[#E9EEF8]
    shadow-[0_10px_40px_rgba(37,99,235,.18)]
  "
>
        AI • CLOUD • CYBERSECURITY • WORKFORCE • EDUCATION • RESEARCH
      </div>

      {/* Heading */}

     <h1
  className="
    mt-8
    text-[58px]
    font-black
    leading-[0.95]
    lg:text-[82px]
   bg-gradient-to-b
  from-[#FFF9DD]
  via-[#F4D06F]
  to-[#C8A44D]
    bg-clip-text
    text-transparent
    drop-shadow-[0_0_20px_rgba(244,208,111,.25)]
  "
>
        Empowering
        <br />
        Organizations
        <br />
        Through
        <br />

       <span className="text-white">
          Technology,
          <br />
          Talent &
          <br />
          Innovation
        </span>
      </h1>

      {/* Description */}

      <p
        className="
          mt-8
          max-w-[560px]
          text-lg
          leading-8
          text-slate-100/90
        "
      >
        Helping organizations across India and the GCC transform
        through Artificial Intelligence, Enterprise Software,
        Cloud Computing, Cybersecurity, Workforce Solutions,
        Professional Education and Applied Research.
      </p>

      {/* CTA Buttons */}

      <div className="mt-10 flex flex-wrap gap-5">
        <motion.button
          whileHover={{
            scale: 1.05,
            y: -2,
          }}
          whileTap={{
            scale: 0.98,
          }}
          className="
            rounded-xl
            bg-blue-700
            px-8
            py-4
            font-semibold
            text-white
            shadow-lg
            transition-all
            hover:bg-blue-800
          "
        >
          Schedule Consultation
        </motion.button>

        <motion.button
          whileHover={{
            scale: 1.05,
            y: -2,
          }}
          whileTap={{
            scale: 0.98,
          }}
          className="
            flex
            items-center
            gap-3
            rounded-xl
            border
            border-slate-300
            bg-white
            px-8
            py-4
            font-semibold
            text-slate-700
            transition-all
            hover:border-blue-600
            hover:text-blue-700
          "
        >
          Explore Solutions

          <FaArrowRight />
        </motion.button>
      </div>
    </motion.div>
  );
};

export default HeroContent;