import { motion } from "framer-motion";
import WorldMap from "../../assets/hero/world-map.svg";
import Skyline from "../../assets/hero/skyline.svg";
import LightParticles from "../../assets/hero/light-particles.svg";
const HeroBackground = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">

    

     {/* Enterprise Background */}

<div
  className="
    absolute
    inset-0
    bg-gradient-to-br
    from-[#06132D]
    via-[#0A2C73]
    to-[#020B1F]
  "
/>
{/* Premium Top Vignette */}

<div
  className="
    absolute
    inset-x-0
    top-0
    h-40
    bg-gradient-to-b
    from-black/35
    to-transparent
    pointer-events-none
  "
/>

      {/* Blue Glow */}

      <motion.div
        animate={{
          scale: [1, 1.15, 1],
         opacity: [0.35, 0.55, 0.35],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
className="
  absolute
  right-[-120px]
  top-12
  h-[900px]
  w-[900px]
  rounded-full
  bg-[#2563EB]
  opacity-60
  blur-[220px]
"
      />

      {/* Gold Glow */}

      <motion.div
        animate={{
          scale: [1, 1.12, 1],
          opacity: [0.20, 0.35, 0.20],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
        }}
       className="
  absolute
  right-[120px]
  top-[180px]
  h-[520px]
  w-[520px]
  rounded-full
  bg-[#D4AF37]
  opacity-35
  blur-[180px]
"
      />

    {/* Left Reading Gradient */}

<div
  className="
    absolute
    left-0
    top-0
    h-full
    lg:w-[32%]
    w-full
    bg-gradient-to-r
    from-[#07152F]
    via-[#07152F]/95
    via-35%
    to-transparent
  "
/>
    {/* Premium Enterprise Texture */}

<div
  className="
    absolute
    inset-0
    opacity-[0.04]
    [background-image:radial-linear(circle_at_center,rgba(255,255,255,.18)_1px,transparent_1px)]
    [background-size:70px_70px]
  "
/>

{/* World Map */}

<img
  src={WorldMap}
  alt=""
  aria-hidden="true"
  className="
    absolute
   right-[-80px]
top-24
w-[860px]
    max-w-none
    opacity-[0.06]
    select-none
    pointer-events-none
  "
/>
{/* Atmospheric Horizon Glow */}

<div
  className="
    absolute
    bottom-0
    left-0
    h-[240px]
    w-full
    bg-gradient-to-t
    from-[#0A2C73]/70
    via-[#0A2C73]/25
    to-transparent
    pointer-events-none
  "
/>
{/* Hero Light Rays */}

<div
  className="
    absolute
    right-[-180px]
    top-[-60px]
    h-[950px]
    w-[950px]
    rounded-full
    opacity-20
    pointer-events-none
    bg-[radial-gradient(circle,rgba(255,255,255,0.18)_0%,rgba(255,255,255,0.08)_25%,transparent_65%)]
  "
/>
<div
  className="
    absolute
    right-[80px]
    top-[160px]
    h-[420px]
    w-[420px]
    rounded-full
    bg-[radial-gradient(circle,rgba(244,208,111,0.30)_0%,transparent_70%)]
    blur-[40px]
    pointer-events-none
  "
/>

{/* Enterprise Skyline */}

<img
  src={Skyline}
  alt=""
  aria-hidden="true"
  className="
    absolute
    bottom-0
    left-0
    w-full
    h-auto
    opacity-[0.18]
    object-cover
    select-none
    pointer-events-none
    z-0
  "
/>

{/* Floating Light Particles */}

<div
  className="
    absolute
    inset-0
    opacity-25
    pointer-events-none
  "
>
  <img
    src={LightParticles}
    alt=""
    className="
      absolute
      inset-0
      h-full
      w-full
      object-cover
      animate-pulse
    "
  />
</div>
      {/* Decorative Rings */}

      <div
        className="
          absolute
          -right-44
          top-20
          h-[760px]
          w-[760px]
          rounded-full
          border
          border-blue-400/15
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
         border-[#F4D06F]/18
        "
      />

    </div>
  );
};

export default HeroBackground;