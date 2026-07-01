import { motion } from "framer-motion";

const HeroBackground = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">

      {/* Main White Background */}

      <div className="absolute inset-0 bg-white" />

      {/* Blue Glow */}

      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.18, 0.28, 0.18],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          absolute
          right-0
          top-24
          h-[700px]
          w-[700px]
          rounded-full
          bg-blue-300
          blur-[170px]
        "
      />

      {/* Gold Glow */}

      <motion.div
        animate={{
          scale: [1, 1.12, 1],
          opacity: [0.08, 0.16, 0.08],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
        }}
        className="
          absolute
          right-40
          top-44
          h-[420px]
          w-[420px]
          rounded-full
          bg-[#C8A44D]
          blur-[120px]
        "
      />

      {/* Left linear */}

      <div
        className="
          absolute
          left-0
          top-0
          h-full
          w-[40%]
          bg-linear-to-r
          from-blue-50
          via-white
          to-transparent
        "
      />

      {/* Top Grid */}

      <div
        className="
          absolute
          inset-0
          opacity-[0.05]
          [background-image:linear-linear(#2563eb_1px,transparent_1px),linear-linear(90deg,#2563eb_1px,transparent_1px)]
          [bg-size:80px_80px]
        "
      />

      {/* Dot Pattern */}

      <div
        className="
          absolute
          inset-0
          opacity-[0.05]
          [background-image:radial-linear(circle,#2563eb_1.3px,transparent_1.3px)]
          [bg-size:36px_36px]
        "
      />

      {/* Decorative Rings */}

      <div
        className="
          absolute
          -right-44
          top-20
          h-[700px]
          w-[700px]
          rounded-full
          border
          border-blue-100
        "
      />

      <div
        className="
          absolute
          -right-24
          top-44
          h-[520px]
          w-[520px]
          rounded-full
          border
          border-[#C8A44D]/30
        "
      />

    </div>
  );
};

export default HeroBackground;