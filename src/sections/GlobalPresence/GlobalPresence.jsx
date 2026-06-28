import Container from "../../common/Container";
import SectionBackground from "../../ui/SectionBackground";
import SectionDivider from "../../ui/SectionDivider";

import GlobalContent from "./GlobalContent";
import GlobalIllustration from "./GlobalIllustration";

const GlobalPresence = () => {
  return (
    <SectionBackground>

      <section
        className="
          relative
          overflow-hidden
          bg-linear-to-br
          from-slate-50
          via-white
          to-blue-50/20
          py-24
        "
      >

        {/* Background Glow */}

        <div
          className="
            absolute
            -left-28
            top-20
            h-96
            w-96
            rounded-full
            bg-blue-100/20
            blur-[150px]
          "
        />

        <div
          className="
            absolute
            -right-20
            bottom-0
            h-107.5
            w-107.5
            rounded-full
            bg-[#C8A44D]/10
            blur-[170px]
          "
        />

        <Container>

          {/* Top Divider */}

          <SectionDivider />

          {/* Content */}

          <div
            className="
              mt-12
              grid
              items-center
              gap-20
              lg:grid-cols-[1.1fr_0.9fr]
            "
          >

            {/* Left */}

            <GlobalContent />

            {/* Right */}

            <GlobalIllustration />

          </div>

        </Container>

      </section>

    </SectionBackground>
  );
};

export default GlobalPresence;