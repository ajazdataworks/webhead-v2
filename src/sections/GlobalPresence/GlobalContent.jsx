import SectionHeading from "../../common/SectionHeading";
import PrimaryButton from "../../common/PrimaryButton";

import GlobalCountry from "./GlobalCountry";
import globalData from "./globalData";

const GlobalContent = () => {
  return (
    <div className="w-full max-w-3xl">

      <SectionHeading
        badge="GLOBAL PRESENCE"
        title="Serving Organizations Across"
        highlight="India & the GCC Region"
        subtitle="Webhead Technologies partners with organizations across India and the Gulf Cooperation Council (GCC), delivering enterprise technology, intelligent workforce solutions, research, professional education and strategic consulting."
        align="left"
      />

      {/* Business Statement */}

      <p
        className="
          mt-6
          text-lg
          leading-8
          text-slate-600
        "
      >
        Our regional presence enables us to understand local business
        environments while delivering globally aligned technology
        solutions. We build long-term partnerships that help
        organizations innovate, transform and grow with confidence.
      </p>

      {/* Countries */}

      <div className="mt-10 space-y-5">

        {globalData.map((country) => (

          <GlobalCountry
            key={country.id}
            country={country}
          />

        ))}

      </div>

      {/* CTA */}

      <div className="mt-10">

        <PrimaryButton
          className="
            bg-[#0F172A]
            px-8
            py-4
            text-base
            font-semibold
            hover:bg-[#1E3A8A]
          "
        >
          Expand With Webhead
        </PrimaryButton>

      </div>

    </div>
  );
};

export default GlobalContent;