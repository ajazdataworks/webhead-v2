import Container from "../common/Container";
import SectionBackground from "../ui/SectionBackground";

import AdvantageContent from "./AdvantageContent";
import AdvantageIllustration from "./AdvantageIllustration";

const Advantage = () => {
  return (
    <SectionBackground
      className="
        bg-linear-to-br
        from-slate-50
        via-white
        to-blue-50/20
        py-24
      "
    >
      <Container>

        <div
          className="
            grid
            items-center
            gap-20
            lg:grid-cols-[1.05fr_0.95fr]
          "
        >

          {/* Left */}

          <AdvantageContent />

          {/* Right */}

          <AdvantageIllustration />

        </div>

      </Container>
    </SectionBackground>
  );
};

export default Advantage;