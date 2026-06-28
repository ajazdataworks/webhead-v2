import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";

import SectionBackground from "../ui/SectionBackground";
import SectionDivider from "../ui/SectionDivider";

import ProcessStep from "./ProcessStep";
import processData from "./processData";

const Process = () => {
  return (
    <SectionBackground
      className="
        bg-linear-to-br
        from-white
        via-slate-50
        to-blue-50/20
        py-24
      "
    >
      <Container>

        {/* Heading */}

        <SectionHeading
          badge="OUR DELIVERY PROCESS"
          title="A Proven Approach"
          highlight="Built for Long-Term Success"
          subtitle="Every successful partnership follows a structured methodology. From understanding your business challenges to delivering measurable outcomes, our process ensures transparency, collaboration and continuous improvement."
        />

        {/* Divider */}

        <SectionDivider />

        {/* Intro */}

        <div className="mx-auto mt-4 max-w-3xl text-center">

          <p
            className="
              text-lg
              leading-8
              text-slate-600
            "
          >
            Our delivery methodology combines strategic consulting,
            enterprise technology, skilled workforce solutions and
            continuous support into a seamless journey that helps
            organizations innovate, transform and grow with confidence.
          </p>

        </div>

        {/* Timeline */}

        <div
          className="
            mt-20
            grid
            grid-cols-1
            gap-10
            md:grid-cols-2
            xl:grid-cols-5
          "
        >

          {processData.map((process, index) => (

            <ProcessStep
              key={process.id}
              process={process}
              isLast={index === processData.length - 1}
            />

          ))}

        </div>

        {/* Bottom Statement */}

        <div
          className="
            mx-auto
            mt-20
            max-w-4xl
            rounded-3xl
            border
            border-blue-100
            bg-linear-to-r
            from-blue-50
            via-white
            to-[#FFF9EB]
            px-10
            py-8
            text-center
            shadow-sm
          "
        >

          <h3
            className="
              text-2xl
              font-bold
              text-slate-900
            "
          >
            Every Partnership Begins with Understanding
          </h3>

          <p
            className="
              mt-4
              text-lg
              leading-8
              text-slate-600
            "
          >
            We don't believe in one-size-fits-all solutions.
            Every engagement is tailored to your organization's
            objectives, ensuring technology, people and strategy
            work together to create measurable and sustainable
            business value.
          </p>

        </div>

      </Container>
    </SectionBackground>
  );
};

export default Process;