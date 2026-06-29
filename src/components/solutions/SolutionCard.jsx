import { FaArrowRight } from "react-icons/fa";

import GlassCard from "../ui/GlassCard";

const SolutionCard = ({ solution }) => {
  const Icon = solution.icon;

  return (
    <GlassCard
      variant="premium"
      glow
      padding="p-7"
      className="h-full"
    >
      {/* Icon */}

      <div
        className="
          flex
          h-16
          w-16
          items-center
          justify-center
          rounded-2xl
          bg-blue-50
          text-blue-700
          transition-all
          duration-500
          group-hover:scale-110
          group-hover:bg-blue-700
          group-hover:text-white
        "
      >
        <Icon size={30} />
      </div>

      {/* Title */}

      <h3
        className="
          mt-6
          text-xl
          font-bold
          leading-snug
          text-slate-900
        "
      >
        {solution.title}
      </h3>

      {/* Premium Divider */}

      <div
        className="
          mt-4
          h-1
          w-12
          rounded-full
          bg-linear-to-r
          from-[#C8A44D]
          via-[#E8C86A]
          to-[#C8A44D]
        "
      />

      {/* Description */}

      <p
        className="
          mt-5
          text-[15px]
          leading-7
          text-slate-600
        "
      >
        {solution.description}
      </p>

      {/* Footer */}

      <div className="mt-8 flex items-center justify-between">

        <button
          className="
            inline-flex
            items-center
            gap-2
            font-semibold
            text-blue-700
            transition-all
            duration-300
            group-hover:text-[#C8A44D]
          "
        >
          Learn More

          <FaArrowRight
            className="
              transition-transform
              duration-300
              group-hover:translate-x-1
            "
          />
        </button>

        <div
          className="
            h-2.5
            w-2.5
            rounded-full
            bg-[#C8A44D]
            transition-all
            duration-300
            group-hover:scale-150
          "
        />

      </div>

    </GlassCard>
  );
};

export default SolutionCard;