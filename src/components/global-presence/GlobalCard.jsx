import GlassCard from "../ui/GlassCard";

const GlobalCard = ({ country }) => {
  const Icon = country.icon;

  return (
    <GlassCard
      variant="premium"
      glow
      padding="p-6"
      className="
        flex
        h-full
        flex-col
      "
    >
      {/* Header */}

      <div className="flex items-center justify-between">

        {/* Country Flag */}

        <img
          src={country.flag}
          alt={country.country}
          className="
            h-10
            w-14
            rounded-md
            object-cover
            shadow-sm
          "
        />

        {/* Icon */}

        <div
          className="
            flex
            h-12
            w-12
            items-center
            justify-center
            rounded-xl
            bg-blue-50
            text-blue-700
            transition-all
            duration-500
            group-hover:bg-blue-700
            group-hover:text-white
            group-hover:scale-110
          "
        >
          <Icon size={22} />
        </div>

      </div>

      {/* Country */}

      <h3
        className="
          mt-6
          text-xl
          font-bold
          text-slate-900
        "
      >
        {country.country}
      </h3>

      {/* Service */}

      <p
        className="
          mt-2
          font-semibold
          text-[#C8A44D]
        "
      >
        {country.title}
      </p>

      {/* Divider */}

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
          flex-1
          text-sm
          leading-7
          text-slate-600
        "
      >
        {country.description}
      </p>

    </GlassCard>
  );
};

export default GlobalCard;