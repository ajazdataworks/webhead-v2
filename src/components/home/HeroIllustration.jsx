import {
  FaBrain,
  FaCloud,
  FaUserTie,
  FaGraduationCap,
  FaChartLine,
  FaShieldAlt,
  FaLaptopCode,
  FaFlask,
} from "react-icons/fa";

import GlassCard from "../ui/GlassCard";

const items = [
  {
    title: "AI & Automation",
    icon: <FaBrain />,
    position: "top-0 left-1/2 -translate-x-1/2",
  },
  {
    title: "Consulting",
    icon: <FaChartLine />,
    position: "top-14 right-0 translate-x-8",
  },
  {
    title: "Workforce",
    icon: <FaUserTie />,
    position: "top-1/2 right-0 translate-x-12 -translate-y-1/2",
  },
  {
    title: "Research",
    icon: <FaFlask />,
    position: "bottom-14 right-0 translate-x-8",
  },
  {
    title: "Education",
    icon: <FaGraduationCap />,
    position: "bottom-0 left-1/2 -translate-x-1/2",
  },
  {
    title: "Cybersecurity",
    icon: <FaShieldAlt />,
    position: "bottom-14 left-0 -translate-x-8",
  },
  {
    title: "Cloud",
    icon: <FaCloud />,
    position: "top-1/2 left-0 -translate-x-12 -translate-y-1/2",
  },
  {
    title: "Enterprise",
    icon: <FaLaptopCode />,
    position: "top-14 left-0 -translate-x-8",
  },
];

const HeroIllustration = () => {
  return (
   <div className="relative flex h-[700px] w-[700px] items-center justify-center">

      {/* Blue Glow */}

      <div className="absolute h-[560px] w-[560px] rounded-full bg-blue-100/40 blur-[120px]" />

      {/* Gold Glow */}

      <div className="absolute h-105 w-105 rounded-full bg-[#C8A44D]/10 blur-[120px]" />

      {/* Outer Ring */}

      <div className="absolute h-152.5 w-152.5 rounded-full border border-blue-100/40" />

      {/* Dashed Orbit */}

      <div className="absolute h-[520px] w-[520px] rounded-full border border-dashed border-blue-200/70" />

      {/* Gold Inner Ring */}

      <div className="absolute h-72.5 w-72.5 rounded-full border border-[#C8A44D]/20" />

      {/* Center Glow */}

      <div className="absolute h-85 w-85 rounded-full bg-blue-300/20 blur-3xl" />

      {/* Center Circle */}

      <div
        className="
          absolute
          z-20
          flex
          h-60
          w-60
          items-center
          justify-center
          rounded-full
          bg-linear-to-br
          from-blue-900
          via-blue-800
          to-slate-900
          text-center
          shadow-2xl
        "
      >
        <div>

          <div
            className="
              mb-3
              inline-flex
              rounded-full
              border
              border-[#C8A44D]/40
              bg-[#C8A44D]/10
              px-4
              py-1
              text-xs
              font-semibold
              uppercase
              tracking-[0.25em]
              text-[#F6D87A]
            "
          >
            Enterprise
          </div>

          <h3 className="text-[30px] font-bold tracking-[0.12em] text-white">
            WEBHEAD
          </h3>

          <p className="mt-2 text-sm font-medium text-blue-100">
            Technology Hub
          </p>

          <p className="mt-2 text-xs uppercase tracking-[0.25em] text-slate-300">
            Building Tomorrow
          </p>

        </div>
      </div>

      {/* Orbit Cards */}

      {items.map((item) => (
        <div
          key={item.title}
          className={`absolute ${item.position} z-30`}
        >
          <GlassCard
            className="
              w-44
              p-5
              flex
              flex-col
              items-center
              text-center
            "
          >
            <div
              className="
                mb-3
                flex
                h-14
                w-14
                items-center
                justify-center
                rounded-full
                bg-blue-50
                text-[26px]
                text-blue-700
                transition-all
                duration-300
                group-hover:bg-blue-700
                group-hover:text-white
              "
            >
              {item.icon}
            </div>

            <p className="text-sm font-semibold text-slate-700">
              {item.title}
            </p>

          </GlassCard>
        </div>
      ))}

    </div>
  );
};

export default HeroIllustration;