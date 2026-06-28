import { FaArrowRight } from "react-icons/fa";

const GlobalCountry = ({ country }) => {
  const Icon = country.icon;

  return (
    <div
      className="
        group
        flex
        items-start
        gap-5
        rounded-2xl
        border
        border-slate-200
        bg-white
        p-5
        shadow-sm
        transition-all
        duration-300
        hover:-translate-y-1
        hover:border-[#C8A44D]
        hover:shadow-lg
      "
    >
      {/* Country Flag */}

      <div className="shrink-0">

        <img
          src={country.flag}
          alt={`${country.country} Flag`}
          className="
            h-8
            w-12
            rounded-md
            border
            border-slate-200
            object-cover
            shadow-sm
          "
        />

      </div>

      {/* Content */}

      <div className="flex-1">

        {/* Country */}

        <div className="flex items-center gap-3">

          <div
            className="
              flex
              h-10
              w-10
              items-center
              justify-center
              rounded-full
              bg-blue-50
              text-blue-700
              transition-all
              duration-300
              group-hover:bg-blue-700
              group-hover:text-white
            "
          >
            <Icon size={18} />
          </div>

          <div>

            <h3 className="text-lg font-bold text-slate-900">
              {country.country}
            </h3>

            <p className="text-sm font-medium text-[#C8A44D]">
              {country.title}
            </p>

          </div>

        </div>

        {/* Description */}

        <p
          className="
            mt-4
            text-[15px]
            leading-7
            text-slate-600
          "
        >
          {country.description}
        </p>

        {/* Learn More */}

        <div
          className="
            mt-5
            inline-flex
            items-center
            gap-2
            text-sm
            font-semibold
            text-blue-700
            transition-all
            duration-300
            group-hover:text-[#C8A44D]
          "
        >
          Regional Expertise

          <FaArrowRight
            className="
              transition-transform
              duration-300
              group-hover:translate-x-1
            "
          />

        </div>

      </div>

    </div>
  );
};

export default GlobalCountry;