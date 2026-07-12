// src/components/hero/HeroGlobe.jsx

import { motion } from "framer-motion";
import GlobeCore from "./GlobeCore";
import OrbitCard from "./OrbitCard";
import { heroServices } from "../../data/heroServices";

const CARD_SIZE = 145;
const ORBIT_SIZE = 620;
const RADIUS = 285;
const ROTATION_DURATION = 120;

const HeroGlobe = () => {
  return (
    <div
      className="
        relative
        mx-auto
        flex
        h-[620px]
        w-[620px]
        items-center
        justify-center
      "
    >
      {/* ================= ORBIT RINGS ================= */}

      <div className="absolute inset-0">

        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            duration: ROTATION_DURATION,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute inset-0"
        >
          <div className="absolute inset-0 rounded-full border border-blue-300/20" />

          <div className="absolute inset-[95px] rounded-full border border-dashed border-blue-300/30" />
        </motion.div>

      </div>

      {/* ================= ORBIT CARDS ================= */}

      {heroServices.map((service, index) => {
        const angle = (360 / heroServices.length) * index;
        const Icon = service.icon;

        return (
          <motion.div
            key={service.id}
            animate={{
              rotate: [angle, angle + 360],
            }}
            transition={{
              duration: ROTATION_DURATION,
              repeat: Infinity,
              ease: "linear",
            }}
            className="
              absolute
              left-1/2
              top-1/2
              will-change-transform
            "
            style={{
              transformOrigin: "0 0",
            }}
          >
            {/* Position on Orbit */}

            <div
              style={{
                transform: `translateY(-${RADIUS}px)`,
              }}
            >
              {/* Keep Card Upright */}

              <motion.div
                animate={{
                  rotate: [-angle, -angle - 360],
                }}
                transition={{
                  duration: ROTATION_DURATION,
                  repeat: Infinity,
                  ease: "linear",
                }}
                style={{
                  width: CARD_SIZE,
                  transform: "translateX(-50%)",
                }}
              >
                <OrbitCard
                  icon={<Icon />}
                  title={service.title}
                  subtitle={service.subtitle}
                />
              </motion.div>
            </div>
          </motion.div>
        );
      })}

      {/* ================= CENTER GLOBE ================= */}

      <div className="relative z-30 scale-[1.12]">
        <GlobeCore />
      </div>
    </div>
  );
};

export default HeroGlobe;