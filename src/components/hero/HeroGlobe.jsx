// src/components/hero/HeroGlobe.jsx

import { motion } from "framer-motion";
import GlobeCore from "./GlobeCore";
import OrbitCard from "./OrbitCard";
import { heroServices } from "../../data/heroServices";

const CARD_SIZE = 165;
const ORBIT_SIZE = 720;
const RADIUS = 340;

const HeroGlobe = () => {
  return (
    <div
      className="
        relative
        mx-auto
        flex
        h-[720px]
        w-[720px]
        items-center
        justify-center
      "
    >
      {/* ================= ORBIT ================= */}

      <motion.div
        animate={{ rotate: 360 }}
        transition={{
          duration: 120,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute inset-0 will-change-transform"
      >
        {/* Orbit Rings */}

        <div className="absolute inset-0 rounded-full border border-blue-100/60" />

        <div className="absolute inset-[110px] rounded-full border border-dashed border-blue-200/60" />

        {/* Orbit Cards */}

        {heroServices.map((service, index) => {
          const angle = (360 / heroServices.length) * index;

          const Icon = service.icon;

          return (
            <div
              key={service.id}
              className="absolute left-1/2 top-1/2 will-change-transform"
              style={{
                transform: `
                  rotate(${angle}deg)
                  translateY(-${RADIUS}px)
                `,
                transformOrigin: "0 0",
              }}
            >
              {/* Keep card upright */}

              <div
                style={{
                  width: CARD_SIZE,
                  transform: `translateX(-50%) rotate(${-angle}deg)`,
                }}
              >
                <OrbitCard
                  icon={<Icon />}
                  title={service.title}
                  subtitle={service.subtitle}
                />
              </div>
            </div>
          );
        })}
      </motion.div>

      {/* ================= CENTER GLOBE ================= */}

      <div className="relative z-30 scale-[1.28]">
        <GlobeCore />
      </div>
    </div>
  );
};

export default HeroGlobe;