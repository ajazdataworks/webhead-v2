import {
  FaBrain,
  FaUsers,
  FaGlobeAsia,
} from "react-icons/fa";

import AdvantageStats from "./AdvantageStats";

const pillars = [
  {
    title: "Technology",
    icon: <FaBrain />,
    position: "-top-2 left-1/2 -translate-x-1/2",
  },
  {
    title: "Workforce",
    icon: <FaUsers />,
    position: "bottom-6 -left-2",
  },
  {
    title: "Innovation",
    icon: <FaGlobeAsia />,
    position: "bottom-6 -right-2",
  },
];

const AdvantageIllustration = () => {
  return (
    <div className="relative flex flex-col items-center">

      {/* Illustration */}

      <div className="relative flex h-130 w-full items-center justify-center">

        {/* Blue Glow */}

        <div className="absolute h-80 w-80 rounded-full bg-blue-100/40 blur-[110px]" />

        {/* Gold Glow */}

        <div className="absolute h-64 w-64 rounded-full bg-[#C8A44D]/10 blur-[100px]" />

        {/* Outer Ring */}

        <div className="absolute h-90 w-90 rounded-full border border-blue-100" />

        {/* Dashed Ring */}

        <div className="absolute h-77.5 w-77.5 rounded-full border border-dashed border-blue-200" />

        {/* Center */}

        <div
          className="
            relative
            z-20
            flex
            h-52
            w-52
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
                text-[11px]
                font-semibold
                uppercase
                tracking-[0.25em]
                text-[#F6D87A]
              "
            >
              Advantage
            </div>

            <h3 className="text-3xl font-bold tracking-wider text-white">
              WEBHEAD
            </h3>

            <p className="mt-2 text-sm text-blue-100">
              Enterprise Value
            </p>

          </div>

        </div>

        {/* Pillars */}

        {pillars.map((pillar) => (
          <div
            key={pillar.title}
            className={`absolute ${pillar.position} z-30`}
          >
            <div
              className="
                flex
                w-36
                flex-col
                items-center
                rounded-2xl
                border
                border-slate-200
                bg-white
                p-5
                shadow-lg
                transition-all
                duration-300
                hover:-translate-y-2
                hover:border-[#C8A44D]
                hover:shadow-xl
              "
            >
              <div
                className="
                  mb-3
                  flex
                  h-12
                  w-12
                  items-center
                  justify-center
                  rounded-full
                  bg-blue-50
                  text-2xl
                  text-blue-700
                "
              >
                {pillar.icon}
              </div>

              <p className="text-sm font-semibold text-slate-700">
                {pillar.title}
              </p>

            </div>
          </div>
        ))}

      </div>

      {/* Statistics */}

      <AdvantageStats />

    </div>
  );
};

export default AdvantageIllustration;