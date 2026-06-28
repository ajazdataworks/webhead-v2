import {
  FaGlobeAsia,
  FaHandshake,
  FaShieldAlt,
} from "react-icons/fa";

import ReactCountryFlag from "react-country-flag";
import GlassCard from "../ui/GlassCard";

const countries = [
  { code: "IN", name: "India" },
  { code: "SA", name: "Saudi Arabia" },
  { code: "AE", name: "United Arab Emirates" },
  { code: "QA", name: "Qatar" },
  { code: "OM", name: "Oman" },
  { code: "KW", name: "Kuwait" },
  { code: "BH", name: "Bahrain" },
];

const TrustBar = () => {
  return (
    <div className="mt-12">

      {/* Trust Indicators */}

      <div
        className="
          flex
          flex-wrap
          items-center
          justify-center
          gap-x-8
          gap-y-4
          lg:justify-start
        "
      >
        {/* Global Presence */}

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
            "
          >
            <FaGlobeAsia className="text-lg" />
          </div>

          <span className="font-semibold text-slate-700">
            Trusted Across India & GCC
          </span>

        </div>

        {/* Partnerships */}

        <div className="hidden items-center gap-3 sm:flex">

          <div
            className="
              flex
              h-10
              w-10
              items-center
              justify-center
              rounded-full
              bg-amber-50
              text-[#C8A44D]
            "
          >
            <FaHandshake />
          </div>

          <span className="font-medium text-slate-600">
            Strategic Partnerships
          </span>

        </div>

        {/* Enterprise */}

        <div className="hidden items-center gap-3 md:flex">

          <div
            className="
              flex
              h-10
              w-10
              items-center
              justify-center
              rounded-full
              bg-green-50
              text-green-600
            "
          >
            <FaShieldAlt />
          </div>

          <span className="font-medium text-slate-600">
            Enterprise Standards
          </span>

        </div>

      </div>

      {/* Countries */}

      <div
        className="
          mt-8
          flex
          flex-wrap
          items-center
          justify-center
          gap-3
          lg:justify-start
        "
      >
        {countries.map((country) => (
          <GlassCard
            key={country.code}
            padding="px-4 py-2.5"
            className="
              group
              inline-flex
              items-center
              gap-3
              transition-all
              duration-300
            "
          >
            <ReactCountryFlag
              countryCode={country.code}
              svg
              style={{
                width: "22px",
                height: "22px",
              }}
            />

            <span
              className="
                text-sm
                font-medium
                whitespace-nowrap
                text-slate-700
                transition-colors
                duration-300
                group-hover:text-slate-900
              "
            >
              {country.name}
            </span>
          </GlassCard>
        ))}
      </div>

      {/* Bottom Statement */}

      <p
        className="
          mt-6
          max-w-2xl
          text-sm
          leading-7
          text-slate-500
        "
      >
        Delivering enterprise technology, intelligent workforce solutions,
        professional education and strategic consulting to organizations
        across India and the Gulf Cooperation Council (GCC).
      </p>

    </div>
  );
};

export default TrustBar;