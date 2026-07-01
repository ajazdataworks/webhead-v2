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
          rounded-[30px]
          border
          border-slate-200/80
          bg-white/90
          backdrop-blur-xl
          p-8
          shadow-[0_10px_35px_rgba(15,23,42,0.07)]
          transition-all
          duration-500
          hover:border-blue-200
          hover:shadow-[0_30px_70px_rgba(37,99,235,0.14)]
        "
      >
        {/* Premium Top Accent */}

        <motion.div
          initial={{ width: 60 }}
          whileHover={{ width: 110 }}
          transition={{ duration: 0.35 }}
          className="
            absolute
            left-8
            top-0
            h-[3px]
            rounded-full
            bg-gradient-to-r
            from-[#1D4ED8]
            to-[#C8A44D]
          "
        />

        {/* Glow */}

        <div
          className="
            absolute
            -right-12
            -top-12
            h-40
            w-40
            rounded-full
            bg-blue-100/50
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
            h-16
            w-16
            items-center
            justify-center
            rounded-2xl
            bg-gradient-to-br
            from-blue-50
            to-blue-100
            text-[30px]
            text-blue-700
            shadow-lg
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
            text-[32px]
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
            mt-5
            flex-grow
            text-[17px]
            leading-9
            font-normal
            text-slate-600
          "
        >
          {service.description}
        </p>

        {/* Footer */}

        <div className="mt-10 flex items-center justify-between">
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
              h-12
              w-12
              items-center
              justify-center
              rounded-full
              bg-blue-50
              text-blue-700
              transition-all
              duration-300
              group-hover:bg-blue-700
              group-hover:text-white
            "
          >
            <FaArrowRight />
          </motion.div>
        </div>
      </div>
    </motion.article>
  );
};

export default ServiceCard;