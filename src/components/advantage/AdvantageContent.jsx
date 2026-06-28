import SectionHeading from "../common/SectionHeading";
import PrimaryButton from "../common/PrimaryButton";

import AdvantageItem from "./AdvantageItem";
import advantageData from "./advantageData";

const AdvantageContent = () => {
  return (
    <div className="max-w-2xl">

      <SectionHeading
        badge="THE WEBHEAD ADVANTAGE"
        title="Empowering Organizations"
        highlight="Beyond Technology"
        subtitle="Webhead Technologies delivers measurable business value by combining enterprise technology, AI-driven innovation, skilled workforce solutions and strategic consulting into one integrated partnership."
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
        We believe successful digital transformation is built on more than
        technology alone. By aligning innovation, people and business
        strategy, we help organizations across India and the GCC region
        achieve sustainable growth, operational excellence and long-term
        competitive advantage.
      </p>

      {/* Advantage Items */}

      <div className="mt-10 space-y-7">

        {advantageData.map((advantage) => (

          <AdvantageItem
            key={advantage.id}
            advantage={advantage}
          />

        ))}

      </div>

      {/* CTA */}

      <div className="mt-12">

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
          Partner With Webhead
        </PrimaryButton>

      </div>

    </div>
  );
};

export default AdvantageContent;