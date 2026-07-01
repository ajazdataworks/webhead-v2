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
      whileHover={{ y: -12 }}
      className="group relative h-full"
    >
      <div
        className="
          relative
          flex
          h-full
          flex-col
          overflow-hidden
          rounded-[28px]
          border
          border-slate-200/80
          bg-white/80
          backdrop-blur-xl
          p-8
          shadow-[0_15px_45px_rgba(15,23,42,0.06)]
          transition-all
          duration-500
          hover:border-blue-200
          hover:shadow-[0_35px_80px_rgba(37,99,235,0.16)]
        "
      >
        {/* Animated Top Accent */}

        <motion.div
          initial={{ width: 60 }}
          whileHover={{ width: 120 }}
          transition={{ duration: 0.35 }}
          className="
            absolute
            left-8
            top-0
            h-1
            rounded-full
            bg-gradient-to-r
            from-blue-700
            to-[#C8A44D]
          "
        />

        {/* Background Glow */}

        <div
          className="
            absolute
            -right-12
            -top-12
            h-36
            w-36
            rounded-full
            bg-blue-100/40
            blur-3xl
            opacity-0
            transition-opacity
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
            h-18
            w-18
            items-center
            justify-center
            rounded-3xl
            bg-gradient-to-br
            from-blue-50
            via-white
            to-blue-100
            text-3xl
            text-blue-700
            shadow-md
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
            text-2xl
            font-extrabold
            leading-snug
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
            text-[15px]
            leading-8
            text-slate-600
          "
        >
          {service.description}
        </p>

        {/* Footer */}

        <div className="mt-8 flex items-center justify-between">
          <span
            className="
              text-sm
              font-bold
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