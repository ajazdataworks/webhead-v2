import { motion } from "framer-motion";

const GlobeCore = () => {
  return (
    <motion.div
      initial={{
        scale: 0.9,
        opacity: 0,
      }}
      animate={{
        scale: 1,
        opacity: 1,
      }}
      transition={{
        duration: 1,
      }}
      className="relative flex items-center justify-center"
    >
      {/* Outer Blue Glow */}

      <motion.div
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.25, 0.55, 0.25],
        }}
        transition={{
          repeat: Infinity,
          duration: 6,
          ease: "easeInOut",
        }}
        className="absolute h-[420px] w-[420px] rounded-full bg-blue-300/20 blur-[110px]"
      />

      {/* Gold Glow */}

      <motion.div
        animate={{
          scale: [1, 1.12, 1],
          opacity: [0.1, 0.25, 0.1],
        }}
        transition={{
          repeat: Infinity,
          duration: 8,
        }}
        className="absolute h-[360px] w-[360px] rounded-full bg-[#C8A44D]/20 blur-[90px]"
      />

      {/* Rotating Gold Ring */}

      <motion.div
        animate={{
          rotate: 360,
        }}
        transition={{
          repeat: Infinity,
          duration: 80,
          ease: "linear",
        }}
        className="absolute h-[340px] w-[340px] rounded-full border-[3px] border-[#C8A44D]/60"
      />

      {/* Rotating Blue Ring */}

      <motion.div
        animate={{
          rotate: -360,
        }}
        transition={{
          repeat: Infinity,
          duration: 60,
          ease: "linear",
        }}
        className="absolute h-[305px] w-[305px] rounded-full border border-blue-300/70"
      />

      {/* Core */}

      <motion.div
        whileHover={{
          scale: 1.03,
        }}
        className="
          relative
          z-20
          flex
          h-[270px]
          w-[270px]
          flex-col
          items-center
          justify-center
          rounded-full
          bg-gradient-to-br
          from-slate-900
          via-blue-900
          to-slate-800
          shadow-[0_30px_90px_rgba(37,99,235,0.35)]
        "
      >
        {/* Inner Glow */}

        <div className="absolute inset-0 rounded-full bg-blue-500/10 blur-xl" />

        <div
          className="
            rounded-full
            border
            border-[#C8A44D]/40
            bg-[#C8A44D]/10
            px-5
            py-2
            text-[11px]
            font-bold
            uppercase
            tracking-[0.30em]
            text-[#F6D87A]
          "
        >
          Enterprise
        </div>

        <h2 className="mt-6 text-4xl font-black tracking-[0.15em] text-white">
          WEBHEAD
        </h2>

        <p className="mt-3 text-base font-medium text-blue-100">
          Technology Hub
        </p>

        <p className="mt-4 text-xs uppercase tracking-[0.35em] text-slate-300">
          Building Tomorrow
        </p>
      </motion.div>
    </motion.div>
  );
};

export default GlobeCore;