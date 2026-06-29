import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";

import SectionBackground from "../ui/SectionBackground";
import SectionDivider from "../ui/SectionDivider";

import GlobalCard from "./GlobalCard";
import globalData from "./globalData";

const GlobalPresence = () => {
  return (
    <SectionBackground
      pattern
      blueGlow
      goldGlow
      className="
        bg-linear-to-br
        from-slate-50
        via-white
        to-blue-50/20
        py-16
        lg:py-20
      "
    >
      <Container>

        {/* Heading */}

        <SectionHeading
          badge="GLOBAL PRESENCE"
          title="Serving Organizations Across"
          highlight="India & GCC"
          subtitle="Webhead Technologies partners with organizations across India and the Gulf Cooperation Council (GCC), delivering enterprise technology, skilled workforce solutions, professional education and strategic consulting."
        />

        {/* Divider */}

        <SectionDivider
          width="sm"
          icon
          className="py-8"
        />

        {/* Intro */}

        <div
          className="
            mx-auto
            max-w-4xl
            text-center
          "
        >
          <p
            className="
              text-lg
              leading-8
              text-slate-600
            "
          >
            Our expanding regional presence enables us to deliver
            technology-driven solutions, workforce excellence and
            strategic partnerships that support sustainable growth
            across multiple industries.
          </p>
        </div>

        {/* Countries */}

        <div
          className="
            mt-16
            grid
            grid-cols-1
            gap-8
            sm:grid-cols-2
            lg:grid-cols-3
            xl:grid-cols-4
          "
        >
          {globalData.map((country) => (
            <GlobalCard
              key={country.id}
              country={country}
            />
          ))}
        </div>

        {/* Bottom Statement */}

        <div
          className="
            mx-auto
            mt-16
            max-w-5xl
            rounded-3xl
            border
            border-blue-100
            bg-linear-to-r
            from-blue-50
            via-white
            to-[#FFF9EB]
            px-8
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
            Expanding Partnerships Beyond Borders
          </h3>

          <p
            className="
              mt-4
              text-base
              leading-7
              text-slate-600
            "
          >
            Our vision is to become a trusted global technology,
            workforce and innovation partner by helping organizations
            embrace digital transformation while developing skilled
            human capital for the future.
          </p>

        </div>

      </Container>
    </SectionBackground>
  );
};

export default GlobalPresence;