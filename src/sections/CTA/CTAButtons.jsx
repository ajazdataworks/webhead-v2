import PrimaryButton from "../../common/PrimaryButton";
import SecondaryButton from "../../common/SecondaryButton";

const CTAButtons = () => {
  return (
    <div
      className="
        mt-10
        flex
        flex-col
        items-center
        justify-center
        gap-5
        sm:flex-row
      "
    >
      <PrimaryButton
        className="
          bg-[#C8A44D]
          px-8
          py-4
          text-base
          font-semibold
          text-white
          hover:bg-[#B89337]
        "
      >
        Schedule a Consultation
      </PrimaryButton>

      <SecondaryButton
        className="
          border-white
          text-white
          hover:bg-white
          hover:text-[#0F172A]
          px-8
          py-4
          text-base
          font-semibold
        "
      >
        Talk to Our Experts
      </SecondaryButton>
    </div>
  );
};

export default CTAButtons;