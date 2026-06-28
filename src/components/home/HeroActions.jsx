import PrimaryButton from "../common/PrimaryButton";
import SecondaryButton from "../common/SecondaryButton";

const HeroActions = () => {
  return (
    <div className="mt-12">

      {/* CTA Buttons */}

      <div
        className="
          flex
          flex-col
          gap-5
          sm:flex-row
          sm:flex-wrap
          sm:items-center
        "
      >
        <PrimaryButton
          className="
            min-h-14
            min-w-60
            justify-center
            rounded-xl
            bg-[#0F172A]
            px-8
            py-4
            text-base
            font-semibold
            shadow-lg
            transition-all
            duration-300
            hover:-translate-y-1
            hover:bg-[#1E3A8A]
            hover:shadow-xl
          "
        >
          Schedule a Consultation
        </PrimaryButton>

        <SecondaryButton
          className="
            min-h-14
            min-w-60
            justify-center
            rounded-xl
            border-2
            border-[#0F172A]
            bg-white
            px-8
            py-4
            text-base
            font-semibold
            text-[#0F172A]
            transition-all
            duration-300
            hover:-translate-y-1
            hover:border-[#1E3A8A]
            hover:bg-[#0F172A]
            hover:text-white
            hover:shadow-lg
          "
        >
          Explore Our Solutions
        </SecondaryButton>
      </div>

      {/* Supporting Message */}

      <p
        className="
          mt-6
          max-w-2xl
          text-[15px]
          leading-7
          text-slate-600
        "
      >
        Partner with <span className="font-semibold text-slate-800">Webhead Technologies</span> to accelerate digital transformation, strengthen workforce capabilities, foster innovation, and achieve sustainable business growth across India and the GCC region.
      </p>

    </div>
  );
};

export default HeroActions;