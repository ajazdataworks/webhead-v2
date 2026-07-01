import { motion } from "framer-motion";
import GlassCard from "../ui/GlassCard";

const OrbitCard = ({
  icon,
  title,
  subtitle,
}) => {
  return (
    <motion.div
      whileHover={{
        y: -8,
        scale: 1.04,
      }}
      transition={{
        duration: 0.25,
      }}
    >
      <GlassCard
        className="
          group
          relative
          w-[150px]
          h-[155px]
          rounded-3xl
          border
          border-white/70
          bg-white/80
          backdrop-blur-2xl
          shadow-[0_15px_45px_rgba(15,23,42,0.10)]
          hover:shadow-[0_25px_60px_rgba(37,99,235,0.18)]
          transition-all
          duration-300
          px-5
          pt-4
          pb-5
          flex
          flex-col
          items-center
          text-center
        "
      >
        {/* Single Gold Accent */}

        <div
          className="
            absolute
            top-0
            left-1/2
            -translate-x-1/2
            w-14
            h-[3px]
            rounded-full
            bg-[#C8A44D]
          "
        />

        {/* Icon */}

        <div
          className="
            mt-3
            mb-3
            flex
            h-12
            w-12
            items-center
            justify-center
            rounded-2xl
            bg-gradient-to-br
            from-blue-50
            to-blue-100
            text-[24px]
            text-blue-700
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

        <h3
          className="
            text-[18px]
            font-bold
            leading-5
            text-slate-900
          "
        >
          {title}
        </h3>

        {/* Subtitle */}

        <p
          className="
            mt-1
            text-[12px]
            leading-5
            text-slate-500
          "
        >
          {subtitle}
        </p>
      </GlassCard>
    </motion.div>
  );
};

export default OrbitCard;