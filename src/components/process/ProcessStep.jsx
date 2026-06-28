import GlassCard from "../ui/GlassCard";

const ProcessStep = ({ process, isLast }) => {
  const Icon = process.icon;

  return (
    <div className="relative flex flex-col items-center text-center">

      {/* Connector Line */}

      {!isLast && (
        <div
          className="
            absolute
            left-1/2
            top-16
            hidden
            h-px
            w-full
            translate-x-1/2
            bg-linear-to-r
            from-[#C8A44D]
            via-blue-200
            to-transparent
            lg:block
          "
        />
      )}

      <GlassCard
        className="
          relative
          z-10
          flex
          w-full
          max-w-60
          flex-col
          items-center
          p-6
          text-center
        "
      >
        {/* Step Number */}

        <div
          className="
            mb-5
            flex
            h-10
            w-10
            items-center
            justify-center
            rounded-full
            bg-[#C8A44D]
            text-sm
            font-bold
            text-white
          "
        >
          {process.step}
        </div>

        {/* Icon */}

        <div
          className="
            mb-5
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
            text-xl
            font-bold
            text-slate-900
          "
        >
          {process.title}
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
            to-[#E8C86A]
          "
        />

        {/* Description */}

        <p
          className="
            mt-5
            text-sm
            leading-7
            text-slate-600
          "
        >
          {process.description}
        </p>
      </GlassCard>

    </div>
  );
};

export default ProcessStep;