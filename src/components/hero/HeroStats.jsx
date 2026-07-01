import { motion } from "framer-motion";
import GlassCard from "../ui/GlassCard";

const stats = [
  {
    value: "250+",
    label: "Enterprise Clients",
  },
  {
    value: "15+",
    label: "Years of Excellence",
  },
  {
    value: "500+",
    label: "Projects Delivered",
  },
  {
    value: "10K+",
    label: "Professionals Trained",
  },
];

const HeroStats = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="relative mt-10"
    >
      <GlassCard
        className="
          rounded-3xl
          border
          border-white/70
          bg-white/80
          backdrop-blur-xl
          shadow-[0_20px_50px_rgba(15,23,42,0.08)]
          overflow-hidden
        "
      >
        <div
          className="
            grid
            grid-cols-2
            lg:grid-cols-4
          "
        >
          {stats.map((item, index) => (
            <motion.div
              key={item.label}
              whileHover={{
                y: -6,
                backgroundColor: "#F8FAFC",
              }}
              transition={{
                duration: 0.25,
              }}
              className="
                relative
                py-10
                px-6
                text-center
              "
            >
              {index !== stats.length - 1 && (
                <div
                  className="
                    absolute
                    right-0
                    top-1/2
                    hidden
                    h-16
                    w-px
                    -translate-y-1/2
                    bg-gradient-to-b
                    from-transparent
                    via-[#C8A44D]
                    to-transparent
                    lg:block
                  "
                />
              )}

              <h2
                className="
                  text-5xl
                  font-black
                  text-blue-700
                "
              >
                {item.value}
              </h2>

              <p
                className="
                  mt-3
                  text-sm
                  font-medium
                  tracking-wide
                  text-slate-600
                "
              >
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>
      </GlassCard>
    </motion.div>
  );
};

export default HeroStats;