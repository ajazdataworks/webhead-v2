import {
  FaBrain,
  FaLaptopCode,
  FaUserNurse,
  FaGraduationCap,
  FaChartLine,
  FaFlask,
} from "react-icons/fa";

import GlassCard from "../ui/GlassCard";

const badges = [
  {
    icon: FaBrain,
    title: "AI & Digital Solutions",
  },
  {
    icon: FaLaptopCode,
    title: "Enterprise Software",
  },
  {
    icon: FaUserNurse,
    title: "Workforce Solutions",
  },
  {
    icon: FaGraduationCap,
    title: "Professional Education",
  },
  {
    icon: FaChartLine,
    title: "Business Consulting",
  },
  {
    icon: FaFlask,
    title: "Research & Innovation",
  },
];

const HeroBadges = () => {
  return (
    <div
      className="
        mt-12
        flex
        flex-wrap
        items-center
        gap-4
      "
    >
      {badges.map((item) => {
        const Icon = item.icon;

        return (
          <GlassCard
            key={item.title}
            padding="px-5 py-3"
            className="
              group
              inline-flex
              min-h-16
              items-center
              gap-3
              transition-all
              duration-300
            "
          >
            {/* Icon */}

            <div
              className="
                flex
                h-11
                w-11
                shrink-0
                items-center
                justify-center
                rounded-full
                bg-blue-50
                text-blue-700
                transition-all
                duration-300
                group-hover:scale-110
                group-hover:bg-blue-700
                group-hover:text-white
              "
            >
              <Icon size={18} />
            </div>

            {/* Title */}

            <span
              className="
                text-sm
                font-semibold
                leading-6
                text-slate-700
                whitespace-nowrap
                transition-colors
                duration-300
                group-hover:text-slate-900
              "
            >
              {item.title}
            </span>
          </GlassCard>
        );
      })}
    </div>
  );
};

export default HeroBadges;