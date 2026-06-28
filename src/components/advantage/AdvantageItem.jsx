import { FaCheckCircle } from "react-icons/fa";

const AdvantageItem = ({ advantage }) => {
  const Icon = advantage.icon;

  return (
    <div
      className="
        group
        flex
        items-start
        gap-5
        rounded-2xl
        border
        border-transparent
        px-2
        py-3
        transition-all
        duration-300
        hover:border-blue-100
        hover:bg-white/70
      "
    >
      {/* Icon */}

      <div
        className="
          flex
          h-14
          w-14
          shrink-0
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
        <Icon size={24} />
      </div>

      {/* Content */}

      <div className="flex-1">

        <div className="flex items-center gap-2">

          <h3
            className="
              text-lg
              font-bold
              text-slate-900
            "
          >
            {advantage.title}
          </h3>

          <FaCheckCircle
            className="
              text-[#C8A44D]
              text-sm
            "
          />

        </div>

        <p
          className="
            mt-2
            leading-7
            text-[15px]
            text-slate-600
          "
        >
          {advantage.description}
        </p>

      </div>

    </div>
  );
};

export default AdvantageItem;