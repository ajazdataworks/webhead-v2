import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";

const HeroContent = () => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      className="max-w-2xl"
    >
      {/* Premium Badge */}

      <div
        className="
          inline-flex
          items-center
          rounded-full
          border
          border-blue-200
          bg-blue-50
          px-6
          py-2
          text-xs
          font-bold
          uppercase
          tracking-[0.28em]
          text-blue-700
        "
      >
        AI • CLOUD • CYBERSECURITY • WORKFORCE • EDUCATION • RESEARCH
      </div>

      {/* Heading */}

      <h1
        className="
          mt-8
          text-5xl
          font-black
          leading-tight
          text-slate-900
          lg:text-6xl
        "
      >
        Empowering
        <br />
        Organizations
        <br />
        Through
        <br />

        <span className="text-blue-700">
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
          max-w-xl
          text-lg
          leading-9
          text-slate-600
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