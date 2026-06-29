import Container from "../../common/Container";
import SectionHeading from "../../common/SectionHeading";
import SectionDivider from "../../ui/SectionDivider";

import PrimaryButton from "../../common/PrimaryButton";
import SecondaryButton from "../../common/SecondaryButton";

import FAQItem from "./FAQItem";
import faqData from "./faqData";

const FAQ = ({
  badge = "FREQUENTLY ASKED QUESTIONS",
  title = "Questions?"
  ,
  highlight = "We've Got Answers",
  subtitle = "Find answers to the most common questions about our enterprise technology solutions, consulting services and workforce offerings.",
  data = faqData,
}) => {
  return (
    <section
      className="
        py-24
        bg-linear-to-br
        from-white
        via-slate-50
        to-blue-50/20
      "
    >
      <Container>

        <SectionHeading
          badge={badge}
          title={title}
          highlight={highlight}
          subtitle={subtitle}
        />

        <SectionDivider
          width="sm"
          icon
          className="py-8"
        />

        <div
          className="
            mt-12
            grid
            gap-10
            lg:grid-cols-[2fr_1fr]
          "
        >

          {/* FAQ List */}

          <div>

            {data.map((item) => (

              <FAQItem
                key={item.id}
                item={item}
              />

            ))}

          </div>

          {/* Contact Card */}

          <div>

            <div
              className="
                sticky
                top-28
                rounded-3xl
                border
                border-blue-100
                bg-linear-to-br
                from-[#0F172A]
                via-[#1E3A8A]
                to-[#0F172A]
                p-8
                text-white
                shadow-xl
              "
            >

              <span
                className="
                  inline-flex
                  rounded-full
                  border
                  border-[#C8A44D]/40
                  bg-[#C8A44D]/10
                  px-4
                  py-2
                  text-xs
                  font-semibold
                  uppercase
                  tracking-[0.2em]
                  text-[#F6D87A]
                "
              >
                Need More Help?
              </span>

              <h3
                className="
                  mt-6
                  text-3xl
                  font-bold
                "
              >
                Let's Talk
              </h3>

              <p
                className="
                  mt-5
                  leading-8
                  text-blue-100
                "
              >
                Our experts are ready to understand your
                business requirements and recommend the
                most suitable technology and workforce
                solutions.
              </p>

              <div className="mt-8 space-y-4">

                <PrimaryButton
                  className="w-full justify-center"
                >
                  Schedule Consultation
                </PrimaryButton>

                <SecondaryButton
                  className="
                    w-full
                    justify-center
                    border-white
                    text-white
                    bg-transparent
                    hover:bg-white
                    hover:text-[#0F172A]
                  "
                >
                  Contact Us
                </SecondaryButton>

              </div>

            </div>

          </div>

        </div>

      </Container>

    </section>
  );
};

export default FAQ;