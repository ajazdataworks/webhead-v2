import { FaArrowRight } from "react-icons/fa";

import GlassCard from "../ui/GlassCard";

const ServiceCard = ({ service }) => {
  const Icon = service.icon;

  return (
    <GlassCard
      variant="premium"
      glow
      padding="p-7"
      className="
        flex
        h-full
        flex-col
      "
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
          transition-colors
          duration-300
          group-hover:text-[#0F172A]
        "
      >
        {service.title}
      </h3>

      {/* Description */}

      <p
        className="
          mt-4
          flex-1
          text-[15px]
          leading-7
          text-slate-600
        "
      >
        {service.description}
      </p>

      {/* Bottom Area */}

      <div
        className="
          mt-8
          flex
          items-center
          justify-between
          border-t
          border-slate-100
          pt-5
        "
      >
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
              transition-all
              duration-300
              group-hover:translate-x-1
            "
          />
        </button>

        {/* Premium Indicator */}

        <div
          className="
            flex
            h-10
            w-10
            items-center
            justify-center
            rounded-full
            bg-blue-50
            transition-all
            duration-300
            group-hover:bg-[#C8A44D]/15
          "
        >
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

      </div>
    </GlassCard>
  );
};

export default ServiceCard;