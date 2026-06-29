import GlassCard from "../../ui/GlassCard";

const FeatureCard = ({ feature }) => {
  const Icon = feature.icon;

  return (
    <GlassCard
      variant="premium"
      glow
      padding="p-8"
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
          duration-300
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
          text-slate-900
        "
      >
        {feature.title}
      </h3>

      {/* Gold Divider */}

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
        {feature.description}
      </p>
    </GlassCard>
  );
};

export default FeatureCard;