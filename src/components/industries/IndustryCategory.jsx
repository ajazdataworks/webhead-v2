import { FaArrowRight, FaCheckCircle } from "react-icons/fa";
import GlassCard from "../ui/GlassCard";

const IndustryCategory = ({ category }) => {
  const Icon = category.icon;

  return (
    <GlassCard
      variant="premium"
      glow
      padding="p-8"
      className="h-full"
    >
      {/* Header */}

      <div className="flex items-start justify-between">

        <div
          className="
            flex
            h-18
            w-18
            items-center
            justify-center
            rounded-2xl
            bg-blue-50
            text-blue-700
            transition-all
            duration-500
            group-hover:bg-blue-700
            group-hover:text-white
            group-hover:rotate-6
          "
        >
          <Icon size={34} />
        </div>

        <span
          className="
            rounded-full
            bg-[#FFF8E8]
            px-3
            py-1
            text-xs
            font-semibold
            uppercase
            tracking-wider
            text-[#B58900]
          "
        >
          Industry
        </span>

      </div>

      {/* Title */}

      <h3
        className="
          mt-7
          text-2xl
          font-bold
          leading-tight
          text-slate-900
        "
      >
        {category.title}
      </h3>

      {/* Gold Divider */}

      <div
        className="
          mt-4
          h-1
          w-16
          rounded-full
          bg-linear-to-r
          from-[#C8A44D]
          to-[#E8C86A]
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
        {category.description}
      </p>

      {/* Capabilities */}

      <div className="mt-8 space-y-4">

        {category.services.map((service) => (
          <div
            key={service}
            className="flex items-center gap-3"
          >
            <FaCheckCircle
              className="text-[#C8A44D]"
            />

            <span
              className="
                text-sm
                font-medium
                text-slate-700
              "
            >
              {service}
            </span>
          </div>
        ))}

      </div>

      {/* Footer */}

      <div
        className="
          mt-10
          flex
          items-center
          justify-between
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
          Explore Industry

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

export default IndustryCategory;