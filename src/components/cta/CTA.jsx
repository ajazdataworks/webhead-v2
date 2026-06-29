import Container from "../common/Container";
import PrimaryButton from "../common/PrimaryButton";
import SecondaryButton from "../common/SecondaryButton";

import SectionBackground from "../ui/SectionBackground";

import {
  FaArrowRight,
  FaPhoneAlt,
} from "react-icons/fa";

const CTA = () => {
  return (
    <SectionBackground
      className="
        bg-linear-to-br
        from-[#0F172A]
        via-[#1E3A8A]
        to-[#0F172A]
        py-16
        lg:py-20
      "
    >
      <Container>

        <div
          className="
            mx-auto
            max-w-5xl
            text-center
            text-white
          "
        >

          {/* Badge */}

          <div
            className="
              inline-flex
              rounded-full
              border
              border-[#C8A44D]/40
              bg-[#C8A44D]/10
              px-5
              py-2
              text-xs
              font-semibold
              uppercase
              tracking-[0.22em]
              text-[#F6D87A]
            "
          >
            Let's Build the Future Together
          </div>

          {/* Heading */}

          <h2
            className="
              mt-8
              text-4xl
              font-bold
              leading-tight
              lg:text-5xl
            "
          >
            Ready to Transform Your Organization?
          </h2>

          {/* Description */}

          <p
            className="
              mx-auto
              mt-6
              max-w-3xl
              text-lg
              leading-8
              text-blue-100
            "
          >
            Whether you need enterprise software, AI solutions,
            skilled workforce services, professional education or
            strategic consulting, Webhead Technologies is ready
            to become your long-term technology partner.
          </p>

          {/* CTA Buttons */}

          <div
            className="
              mt-10
              flex
              flex-col
              justify-center
              gap-5
              sm:flex-row
            "
          >

            <PrimaryButton
              className="
                min-w-64
                justify-center
                bg-[#C8A44D]
                px-8
                py-4
                text-base
                font-semibold
                hover:bg-[#D8B45B]
              "
            >
              Schedule a Consultation

              <FaArrowRight />
            </PrimaryButton>

          <SecondaryButton
  className="
    min-w-64
    justify-center
    border-white
    bg-transparent
    px-8
    py-4
    text-base
    font-semibold
    text-white
    hover:bg-white
    hover:text-[#0F172A]
  "
>
              <FaPhoneAlt />

              Contact Our Team
            </SecondaryButton>

          </div>

          {/* Bottom Trust */}

          <div
            className="
              mt-12
              flex
              flex-wrap
              justify-center
              gap-8
              text-sm
              text-blue-100
            "
          >

            <span>✔️ Enterprise Solutions</span>

            <span>✔️ AI & Automation</span>

            <span>✔️ Skilled Workforce</span>

            <span>✔️ Professional Education</span>

            <span>✔️ Research & Consulting</span>

          </div>

        </div>

      </Container>
    </SectionBackground>
  );
};

export default CTA;