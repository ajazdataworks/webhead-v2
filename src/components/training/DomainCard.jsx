import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";

const DomainCard = ({
  icon,
  title,
  description,
  skills = [],
}) => {
  return (
    <motion.article
      whileHover={{
        y: -10,
      }}
      transition={{
        duration: 0.3,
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
          border-white/70
          bg-white/90
          p-8
          shadow-[0_20px_55px_rgba(15,23,42,.08)]
          backdrop-blur-xl
          transition-all
          duration-300
          hover:border-blue-300
          hover:shadow-[0_35px_75px_rgba(29,78,216,.18)]
        "
      >

        {/* Top Accent */}

        <div
          className="
            absolute
            left-8
            top-0
            h-1
            w-16
            rounded-full
            bg-gradient-to-r
            from-[#1D4ED8]
            to-[#C8A44D]
            transition-all
            duration-300
            group-hover:w-28
          "
        />

        {/* Glow */}

        <div
          className="
            absolute
            -right-14
            -top-14
            h-40
            w-40
            rounded-full
            bg-blue-200/30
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
            mb-8
            flex
            h-16
            w-16
            items-center
            justify-center
            rounded-2xl
            bg-gradient-to-br
            from-blue-50
            via-white
            to-blue-100
            text-[30px]
            text-blue-700
            shadow-[0_15px_35px_rgba(29,78,216,.18)]
            transition-all
            duration-300
            group-hover:scale-110
            group-hover:bg-blue-700
            group-hover:text-white
          "
        >
          {icon}
        </div>

        {/* Title */}

        <h3 className="text-3xl font-bold tracking-[-0.03em] text-slate-900">
          {title}
        </h3>

        {/* Description */}

        <p className="mt-5 text-[17px] leading-8 text-slate-600">
          {description}
        </p>

        {/* Skills */}

        <div className="mt-8 flex flex-wrap gap-3">

          {skills.map((skill) => (

            <span
              key={skill}
              className="
                rounded-full
                border
                border-blue-100
                bg-blue-50
                px-4
                py-2
                text-sm
                font-semibold
                text-blue-700
              "
            >
              {skill}
            </span>

          ))}

        </div>

        {/* Footer */}

        <div className="mt-auto flex items-center justify-between pt-10">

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

          <div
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
          </div>

        </div>

      </div>
    </motion.article>
  );
};

export default DomainCard;