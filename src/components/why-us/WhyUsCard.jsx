import GlassCard from "../ui/GlassCard";

const WhyUsCard = ({ item }) => {
  const Icon = item.icon;

  return (
    <GlassCard
      variant="premium"
      glow
      padding="p-8"
      className="
        flex
        h-full
        flex-col
      "
    >
      {/* Header */}

      <div className="flex items-start gap-5">

        {/* Icon */}

        <div
          className="
            flex
            h-16
            w-16
            shrink-0
            items-center
            justify-center
            rounded-2xl
            bg-blue-50
            text-blue-700
            shadow-sm
            transition-all
            duration-500
            group-hover:rotate-6
            group-hover:scale-110
            group-hover:bg-blue-700
            group-hover:text-white
          "
        >
          <Icon size={28} />
        </div>

        {/* Title */}

        <div className="flex-1">

          <h3
            className="
              text-xl
              font-bold
              leading-tight
              text-slate-900
              transition-colors
              duration-300
              group-hover:text-[#0F172A]
            "
          >
            {item.title}
          </h3>

          <div
            className="
              mt-3
              h-1
              w-14
              rounded-full
              bg-linear-to-r
              from-[#C8A44D]
              via-[#E8C86A]
              to-[#C8A44D]
            "
          />

        </div>

      </div>

      {/* Description */}

      <p
        className="
          mt-6
          flex-1
          text-[15px]
          leading-7
          text-slate-600
        "
      >
        {item.description}
      </p>

      {/* Bottom Section */}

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
        <span
          className="
            text-xs
            font-semibold
            uppercase
            tracking-[0.25em]
            text-[#C8A44D]
          "
        >
          Webhead Advantage
        </span>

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

export default WhyUsCard;