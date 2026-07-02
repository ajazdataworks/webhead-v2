import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";

const IndustryCard = ({ industry, index }) => {
  const Icon = industry.icon;

  return (
    <motion.article
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.55,
        delay: index * 0.06,
      }}
      whileHover={{
        y: -10,
      }}
      className="group relative h-full"
    >
      <div
        className="
          relative
          flex
          h-full
          flex-col
          overflow-hidden
          rounded-[30px]
          border
          border-slate-200
          bg-white
          p-8
          shadow-[0_18px_45px_rgba(15,23,42,.08)]
          transition-all
          duration-500
          hover:border-blue-300
          hover:shadow-[0_35px_80px_rgba(37,99,235,.16)]
        "
      >
        {/* Premium Background Glow */}

        <div
          className="
            absolute
            -right-20
            -top-20
            h-48
            w-48
            rounded-full
            bg-blue-100/70
            blur-3xl
            opacity-0
            transition-all
            duration-500
            group-hover:opacity-100
          "
        />

        {/* Gold Accent */}

        <div
          className="
            absolute
            top-0
            left-8
            h-1
            w-20
            rounded-full
            bg-gradient-to-r
            from-[#1D4ED8]
            to-[#C8A44D]
            transition-all
            duration-500
            group-hover:w-32
          "
        />

        {/* Icon */}

        <div
          className="
            relative
            z-10
            flex
            h-18
            w-18
            items-center
            justify-center
            rounded-3xl
            bg-gradient-to-br
            from-blue-50
            via-white
            to-blue-100
            text-[34px]
            text-blue-700
            shadow-[0_15px_35px_rgba(29,78,216,.18)]
            transition-all
            duration-300
            group-hover:scale-110
            group-hover:-rotate-6
            group-hover:bg-blue-700
            group-hover:text-white
          "
        >
          <Icon />
        </div>

        {/* Title */}

        <h3
          className="
            mt-8
            text-[30px]
            font-bold
            leading-tight
            tracking-[-0.03em]
            text-slate-900
          "
        >
          {industry.title}
        </h3>

        {/* Description */}

        <p
          className="
            mt-5
            flex-grow
            text-[16px]
            leading-8
            text-slate-600
          "
        >
          {industry.description}
        </p>

        {/* Divider */}

        <div className="mt-8 border-t border-slate-100 pt-6">

          <button
            className="
              flex
              items-center
              gap-3
              font-semibold
              tracking-wide
              text-blue-700
              transition-all
              duration-300
              group-hover:gap-5
            "
          >
            Explore Solutions

            <FaArrowRight />
          </button>

        </div>

        {/* Inner Border */}

        <div
          className="
            pointer-events-none
            absolute
            inset-[1px]
            rounded-[29px]
            border
            border-white/70
          "
        />
      </div>
    </motion.article>
  );
};

export default IndustryCard;