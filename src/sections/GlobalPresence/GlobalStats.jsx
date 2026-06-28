import {
  FaGlobeAsia,
  FaHandshake,
  FaShieldAlt,
  FaRocket,
} from "react-icons/fa";

const stats = [
  {
    icon: FaGlobeAsia,
    title: "India & GCC",
    subtitle: "Regional Focus",
  },
  {
    icon: FaHandshake,
    title: "Strategic",
    subtitle: "Partnerships",
  },
  {
    icon: FaShieldAlt,
    title: "Enterprise",
    subtitle: "Standards",
  },
  {
    icon: FaRocket,
    title: "Innovation",
    subtitle: "Driven",
  },
];

const GlobalStats = () => {
  return (
    <div
      className="
        mt-12
        grid
        w-full
        grid-cols-2
        gap-5
      "
    >
      {stats.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="
              group
              rounded-2xl
              border
              border-slate-200
              bg-white
              p-6
              text-center
              shadow-sm
              transition-all
              duration-300
              hover:-translate-y-1
              hover:border-[#C8A44D]
              hover:shadow-lg
            "
          >
            {/* Icon */}

            <div
              className="
                mx-auto
                flex
                h-14
                w-14
                items-center
                justify-center
                rounded-full
                bg-blue-50
                text-blue-700
                transition-all
                duration-300
                group-hover:bg-blue-700
                group-hover:text-white
              "
            >
              <Icon size={24} />
            </div>

            {/* Title */}

            <h3
              className="
                mt-5
                text-xl
                font-bold
                text-slate-900
              "
            >
              {item.title}
            </h3>

            {/* Subtitle */}

            <p
              className="
                mt-2
                text-sm
                font-medium
                text-slate-600
              "
            >
              {item.subtitle}
            </p>
          </div>
        );
      })}
    </div>
  );
};

export default GlobalStats;