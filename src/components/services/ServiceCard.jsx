import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";

const ServiceCard = ({ service, index }) => {
  const Icon = service.icon;

  return (
    <motion.article
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.55,
        delay: index * 0.08,
      }}
      whileHover={{ y: -10 }}
      className="group relative h-full"
    >
      <div
       className="
  relative
  flex
  h-full
  flex-col
  overflow-hidden
  rounded-[25px]
  border
  border-slate-300
  bg-white
  p-6
  lg:p-7
  shadow-lg
  transition-all
  duration-500
  hover:-translate-y-2
  hover:border-blue-400
  hover:shadow-2xl
"

      >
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
        {/* Premium Top Accent */}

        <motion.div
          initial={{ width: 60 }}
          whileHover={{ width: 90 }}
          transition={{ duration: 0.35 }}
          className="
            absolute
            left-6
            lg:left-7
            top-0
            h-1
            rounded-full
            bg-gradient-to-r
            from-[#1D4ED8]
            to-[#C8A44D]
          "
        />

        {/* Premium Glow */}

        <div
          className="
            absolute
            -right-16
            -top-16
            h-48
            w-48
            rounded-full
            bg-blue-200/80
            blur-3xl
            opacity-0
            transition-all
            duration-500
            group-hover:opacity-100
          "
        />

        <div
          className="
            absolute
            -left-12
            -bottom-12
            h-40
            w-40
            rounded-full
            bg-cyan-200/60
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
            relative
            z-10
            flex
            h-14
            w-14
            text-[26px]
            items-center
            justify-center
            rounded-2xl
            bg-gradient-to-br
            from-blue-50
            to-blue-100
            text-[30px]
            text-blue-700
            shadow-[0_16px_35px_rgba(29,78,216,0.22)]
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
            mt-6
            text-[28px]
            lg:text-[30px]
            font-semibold
            leading-[1.15]
            tracking-[-0.03em]
            text-slate-900
          "
        >
          {service.title}
        </h3>

        {/* Description */}

        <p
          className="
            mt-4
            flex-grow
            text-[16px]
            leading-7
            text-slate-600
          "
        >
          {service.description}
        </p>

        {/* Footer */}

        <div className="mt-7 flex items-center justify-between border-t border-slate-100 pt-4">
          <span
            className="
              text-sm
              font-semibold
              uppercase
              tracking-[0.22em]
              text-blue-700
            "
          >
            Learn More
          </span>

          <motion.div
            whileHover={{ x: 5 }}
            className="
              flex
              h-11
              w-11
              items-center
              justify-center
              rounded-full
              bg-blue-50
              text-blue-700
              transition-all
              duration-300
              group-hover:bg-blue-700
              group-hover:text-white
              group-hover:shadow-[0_10px_25px_rgba(29,78,216,0.35)]
            "
          >
            <FaArrowRight />
          </motion.div>
        </div>

        {/* Premium Border Highlight */}

        <div
          className="
            pointer-events-none
            absolute
            inset-0
            rounded-[26px]
            ring-1
            ring-white/60
          "
        />
      </div>
    </motion.article>
  );
};

export default ServiceCard;