import { motion } from "framer-motion";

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
    <motion.section
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="relative mt-8"
    >
      <div
        className="
          relative
          overflow-hidden
          rounded-[24px]
          border
          border-white/10
          bg-gradient-to-r
          from-[#07152F]/95
          via-[#0B245A]/95
          to-[#07152F]/95
          backdrop-blur-2xl
          shadow-[0_30px_80px_rgba(0,0,0,.35)]
        "
      >
        {/* Blue Glow */}

        <div
          className="
            absolute
            -left-20
            top-1/2
            h-48
            w-48
            -translate-y-1/2
            rounded-full
            bg-blue-500/15
            blur-[110px]
          "
        />

        {/* Gold Glow */}

        <div
          className="
            absolute
            -right-16
            top-0
            h-40
            w-40
            rounded-full
            bg-[#F4D06F]/10
            blur-[100px]
          "
        />

        {/* Top Gold Line */}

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

        <div
          className="
            relative
            z-10
            grid
            grid-cols-2
            lg:grid-cols-4
          "
        >
          {stats.map((item, index) => (
            <motion.div
              key={item.label}
              whileHover={{
                y: -4,
                scale: 1.03,
              }}
              transition={{ duration: 0.25 }}
              className="
                relative
                px-6
                py-7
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
                    h-12
                    w-px
                    -translate-y-1/2
                    bg-gradient-to-b
                    from-transparent
                    via-[#F4D06F]/60
                    to-transparent
                    lg:block
                  "
                />
              )}

              <h2
                className="
                  text-4xl
                  lg:text-5xl
                  font-black
                  text-[#F4D06F]
                  leading-none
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
                  text-blue-100/90
                "
              >
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom Gold Line */}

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
      </div>
    </motion.section>
  );
};

export default HeroStats;