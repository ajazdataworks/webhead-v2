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
      whileHover={{
        y: -8,
        scale: 1.015,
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
          border-white/10

          bg-gradient-to-br
          from-[#07152F]
          via-[#0B2F78]
          to-[#06132D]

          backdrop-blur-2xl

          p-6
          lg:p-7

          shadow-[0_30px_80px_rgba(0,0,0,.35)]

          transition-all
          duration-500

          hover:-translate-y-2
          hover:border-[#F4D06F]/20
          hover:shadow-[0_45px_110px_rgba(0,0,0,.45)]
        "
      >
        {/* Top Gold Divider */}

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

        {/* Inner Border */}

        <div
          className="
            pointer-events-none
            absolute
            inset-[1px]
            rounded-[28px]
            border
            border-white/5
          "
        />

        {/* Premium Reflection */}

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

        {/* Blue Glow */}

        <div
          className="
            absolute
            -right-20
            -top-20
            h-52
            w-52
            rounded-full
            bg-[#2563EB]/12
            blur-[120px]
            opacity-0
            transition-all
            duration-500
            group-hover:opacity-100
          "
        />

        {/* Gold Glow */}

        <div
          className="
            absolute
            -left-20
            -bottom-20
            h-44
            w-44
            rounded-full
            bg-[#F4D06F]/10
            blur-[110px]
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
            from-[#123B92]
            to-[#2563EB]

            text-[28px]
            text-[#F4D06F]

            shadow-[0_18px_40px_rgba(37,99,235,.30)]

            transition-all
            duration-300

            group-hover:scale-110
            group-hover:-rotate-6
          "
        >
          <Icon />
        </div>

        {/* Title */}

        <h3
          className="
            mt-6

            text-[24px]
            lg:text-[26px]

            font-bold

            leading-[1.15]

            tracking-[-0.03em]

            text-white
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
            leading-7

            text-blue-100/85
          "
        >
          {service.description}
        </p>

        {/* Footer */}

        <div
          className="
            mt-8
            flex
            items-center
            justify-between

            border-t
            border-white/10

            pt-5
          "
        >
          <span
            className="
              text-sm
              font-semibold
              uppercase
              tracking-[0.22em]

              text-[#F4D06F]
            "
          >
            Learn More
          </span>

          <motion.div
            whileHover={{
              x: 5,
            }}
            transition={{
              duration: 0.25,
            }}
            className="
              flex
              h-11
              w-11
              items-center
              justify-center

              rounded-full

              border
              border-white/10

              bg-white/10

              text-[#F4D06F]

              backdrop-blur-xl

              transition-all
              duration-300

              group-hover:bg-[#F4D06F]
              group-hover:text-[#06132D]
              group-hover:shadow-[0_15px_35px_rgba(244,208,111,.30)]
            "
          >
            <FaArrowRight />
          </motion.div>
        </div>

        {/* Bottom Gold Divider */}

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

        {/* Outer Highlight */}

        <div
          className="
            pointer-events-none
            absolute
            inset-0
            rounded-[30px]

            ring-1
            ring-white/5
          "
        />
      </div>
    </motion.article>
  );
};

export default ServiceCard;