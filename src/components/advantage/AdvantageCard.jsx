const AdvantageCard = ({ advantage }) => {
  const Icon = advantage.icon;

  return (
    <div
      className="
        group
        relative
        overflow-hidden
        rounded-3xl
        border
        border-slate-200
        bg-linear-to-br
        from-white
        via-white
        to-slate-50
        p-8
        shadow-sm
        transition-all
        duration-500
        hover:-translate-y-2
        hover:border-[#C8A44D]
        hover:shadow-2xl
      "
    >
      {/* Gold Accent */}

      <div
        className="
          absolute
          left-0
          top-0
          h-1
          w-full
          bg-linear-to-r
          from-[#C8A44D]
          via-[#E8C86A]
          to-[#C8A44D]
        "
      />

      {/* Background Glow */}

      <div
        className="
          absolute
          -right-12
          -top-12
          h-40
          w-40
          rounded-full
          bg-blue-100/20
          blur-3xl
          transition-all
          duration-500
          group-hover:bg-[#C8A44D]/20
        "
      />

      {/* Icon */}

      <div
        className="
          relative
          z-10
          flex
          h-18
          w-18
          items-center
          justify-center
          rounded-2xl
          bg-blue-50
          text-blue-700
          shadow-md
          transition-all
          duration-500
          group-hover:rotate-6
          group-hover:bg-blue-700
          group-hover:text-white
        "
      >
        <Icon size={34} />
      </div>

      {/* Title */}

      <h3
        className="
          relative
          z-10
          mt-8
          text-2xl
          font-bold
          leading-tight
          text-slate-900
        "
      >
        {advantage.title}
      </h3>

      {/* Description */}

      <p
        className="
          relative
          z-10
          mt-5
          text-[15px]
          leading-7
          text-slate-600
        "
      >
        {advantage.description}
      </p>
    </div>
  );
};

export default AdvantageCard;