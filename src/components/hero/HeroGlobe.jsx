import { motion } from "framer-motion";
import GlobeCore from "./GlobeCore";
import OrbitCard from "./OrbitCard";
import { heroServices } from "../../data/heroServices";

const CARD_SIZE = 150;
const ORBIT_SIZE = 660;
const RADIUS = 310;

const HeroGlobe = () => {
  return (
    <div className="relative w-[660px] h-[660px] mx-auto flex items-center justify-center">

      {/* Rotating Orbit Layer */}

      <motion.div
        animate={{ rotate: 360 }}
        transition={{
          duration: 90,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute inset-0"
      >
        {/* Rings */}

        <div className="absolute inset-0 rounded-full border border-blue-100" />

        <div className="absolute inset-[55px] rounded-full border border-[#C8A44D]/40" />

        <div className="absolute inset-[110px] rounded-full border border-dashed border-blue-200" />

        {/* Orbit Cards */}

        {heroServices.map((service, index) => {
          const angle = (360 / heroServices.length) * index;

          const Icon = service.icon;

          return (
            <div
              key={service.id}
              className="absolute left-1/2 top-1/2"
              style={{
                transform: `
                  rotate(${angle}deg)
                  translateY(-${RADIUS}px)
                `,
                transformOrigin: "0 0",
              }}
            >
              {/* Counter Rotation */}

              <motion.div
                animate={{ rotate: -360 }}
                transition={{
                  duration: 90,
                  repeat: Infinity,
                  ease: "linear",
                }}
                style={{
                  width: CARD_SIZE,
                }}
              >
                <div
                  style={{
                    transform: `rotate(${-angle}deg)`,
                  }}
                >
                  <OrbitCard
                    icon={<Icon />}
                    title={service.title}
                    subtitle={service.subtitle}
                  />
                </div>
              </motion.div>
            </div>
          );
        })}
      </motion.div>

      {/* Fixed Globe */}

      <div className="relative z-30 scale-[1.28]">
        <GlobeCore />
      </div>
    </div>
  );
};

export default HeroGlobe;