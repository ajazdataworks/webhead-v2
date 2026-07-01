import { motion } from "framer-motion";
import { FaChevronDown } from "react-icons/fa";

const ScrollIndicator = () => {
  return (
    <motion.div
      animate={{
        y: [0, 10, 0],
      }}
      transition={{
        repeat: Infinity,
        duration: 1.8,
      }}
      className="
        absolute
        bottom-8
        left-1/2
        -translate-x-1/2
        z-30
        flex
        flex-col
        items-center
      "
    >
      <span className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">
        Scroll
      </span>

      <div className="flex h-12 w-7 items-start justify-center rounded-full border-2 border-slate-300 p-1">
        <motion.div
          animate={{
            y: [0, 12, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 1.5,
          }}
          className="h-2 w-2 rounded-full bg-blue-700"
        />
      </div>

      <FaChevronDown className="mt-2 text-blue-700" />
    </motion.div>
  );
};

export default ScrollIndicator;