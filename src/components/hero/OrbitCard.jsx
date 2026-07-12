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
  variant=""
  border={false}
      
        className="
          group
          relative
          w-[150px]
          h-[150px]
          rounded-3xl
          border
          border-white/70
         bg-gradient-to-br
        from-[#133C8A]/88
        via-[#0C2C68]/92
        to-[#081528]/95
        backdrop-blur-2xl
        border-[#5B86FF]/20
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
  h-12
  w-12
  items-center
  justify-center
  rounded-2xl
  bg-gradient-to-br
  from-[#173E8C]
  via-[#1D4ED8]
  to-[#2563EB]
  text-[22px]
  text-[#E8F1FF]
  transition-all
  duration-300
  shadow-[0_10px_30px_rgba(29,78,216,.18)]
  group-hover:scale-110
  group-hover:bg-[#F4D06F]
  group-hover:text-[#0B1E4A]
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
           text-white
            drop-shadow-[0_1px_8px_rgba(255,255,255,.25)]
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
            text-[#D8E6FF]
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