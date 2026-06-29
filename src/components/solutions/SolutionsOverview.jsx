import Container from "../common/Container";
import SectionDivider from "../ui/SectionDivider";

const SolutionsOverview = () => {
  return (
    <section className="py-16 lg:py-20">

      <Container>

        {/* Heading */}

        <div className="mx-auto max-w-4xl text-center">

          <span
            className="
              inline-flex
              rounded-full
              border
              border-[#C8A44D]/30
              bg-[#C8A44D]/10
              px-5
              py-2
              text-xs
              font-semibold
              uppercase
              tracking-[0.22em]
              text-[#B88916]
            "
          >
            Enterprise Technology Solutions
          </span>

          <h2
            className="
              mt-6
              text-4xl
              font-bold
              text-slate-900
            "
          >
            Transforming Businesses Through
            <span className="block text-blue-700">
              Innovation & Technology
            </span>
          </h2>

          <p
            className="
              mt-6
              text-lg
              leading-8
              text-slate-600
            "
          >
            Webhead Technologies delivers future-ready enterprise
            solutions that combine artificial intelligence,
            cloud computing, enterprise software, cybersecurity
            and workforce excellence to help organizations
            innovate, grow and remain competitive in the
            digital era.
          </p>

        </div>

        <SectionDivider
          width="sm"
          icon
          className="py-10"
        />

        {/* Content */}

        <div
          className="
            grid
            gap-10
            lg:grid-cols-2
            lg:items-center
          "
        >

          {/* Left */}

          <div>

            <h3
              className="
                text-3xl
                font-bold
                text-slate-900
              "
            >
              Building Technology That Creates Business Value
            </h3>

            <p
              className="
                mt-6
                text-lg
                leading-8
                text-slate-600
              "
            >
              We believe technology should solve real business
              challenges—not add complexity. Every solution we
              design focuses on improving operational efficiency,
              accelerating digital transformation and creating
              measurable business outcomes.
            </p>

          </div>

          {/* Right */}

          <div
            className="
              rounded-3xl
              border
              border-blue-100
              bg-linear-to-br
              from-blue-50
              via-white
              to-[#FFF9EB]
              p-8
              shadow-sm
            "
          >

            <h4
              className="
                text-xl
                font-bold
                text-slate-900
              "
            >
              What We Deliver
            </h4>

            <ul
              className="
                mt-6
                space-y-4
                text-slate-600
              "
            >
              <li>✓ Enterprise Software Development</li>
              <li>✓ AI & Intelligent Automation</li>
              <li>✓ Cloud & Digital Infrastructure</li>
              <li>✓ Cybersecurity Solutions</li>
              <li>✓ Business Consulting</li>
              <li>✓ Workforce Development</li>
            </ul>

          </div>

        </div>

      </Container>

    </section>
  );
};

export default SolutionsOverview;