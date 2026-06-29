import GlassCard from "../../ui/GlassCard";

const StatCard = ({ stat }) => {
  const Icon = stat.icon;

  return (
    <GlassCard
      variant="premium"
      glow
      padding="p-8"
      className="h-full text-center"
    >
      <div
        className="
          mx-auto
          flex
          h-18
          w-18
          items-center
          justify-center
          rounded-full
          bg-blue-50
          text-3xl
          text-blue-700
          transition-all
          duration-300
          group-hover:bg-blue-700
          group-hover:text-white
        "
      >
        <Icon />
      </div>

      <h3
        className="
          mt-6
          text-4xl
          font-extrabold
          text-slate-900
        "
      >
        {stat.value}
      </h3>

      <div
        className="
          mx-auto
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

      <p
        className="
          mt-5
          text-base
          font-medium
          text-slate-600
        "
      >
        {stat.label}
      </p>
    </GlassCard>
  );
};

export default StatCard;