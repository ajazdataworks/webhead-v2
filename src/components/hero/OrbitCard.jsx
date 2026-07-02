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
    y:-10,
    scale:1.05,
    rotate:-1,
}}
      transition={{
        duration: 0.25,
      }}
    >
      <GlassCard
      
        className="
          group
          relative
          w-[165px]
          h-[165px]
          rounded-3xl
          border
          border-white/70
         bg-white/75
        border-white/60
        ring-1
        ring-white/40
        shadow-[0_22px_60px_rgba(15,23,42,.12)]
        hover:shadow-[0_35px_80px_rgba(29,78,216,.20)]
          transition-all
          duration-300
          px-5
          pt-3
          pb-3
          flex
          flex-col
          items-center
          text-center
        "
      >
        {/* Premium Glow */}

<div
  className="
    absolute
    -right-10
    -top-10
    w-28
    h-28
    rounded-full
    bg-blue-300/30
    blur-3xl
    opacity-0
    transition-all
    duration-500
    group-hover:scale-115
    group-hover:-rotate-6
  "
/>
        {/* Single Gold Accent */}

        <div
          className="
            absolute
            top-0
            left-1/2
            -translate-x-1/2
            w-18
            h-[3px]
            rounded-full
           bg-gradient-to-r
          from-[#1D4ED8]
          to-[#C8A44D]
          "
        />

        {/* Icon */}

        <div
          className="
            mt-2
            mb-2
            flex
            h-14
            w-14
            items-center
            justify-center
            rounded-2xl
            bg-gradient-to-br
            from-white
          via-blue-50
          to-blue-100
            text-[26px]
            text-blue-700
            transition-all
            duration-300
            group-hover:scale-110
            group-hover:bg-blue-700
            group-hover:text-white
            shadow-[0_10px_30px_rgba(29,78,216,.18)]
          "
        >
          {icon}
        </div>

        {/* Title */}

        <h3
          className="
           text-[18px]
            tracking-[-0.02em]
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
            leading-4
            font-medium
            text-slate-500
          "
        >
          {subtitle}
        </p>
        <div
  className="
    pointer-events-none
    absolute
    inset-[1px]
    rounded-[22px]
    border
    border-white/40
  "
/>
      </GlassCard>
    </motion.div>
  );
};

export default OrbitCard;