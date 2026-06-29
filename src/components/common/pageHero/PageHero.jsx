import Container from "../Container";
import HeroPattern from "./HeroPattern";

const PageHero = ({
  badge,
  title,
  highlight,
  description,
}) => {
  return (
    <section
      className="
        relative
        overflow-hidden
        bg-linear-to-br
        from-slate-50
        via-white
        to-blue-50/30
        pt-36
        pb-24
      "
    >
      {/* Background Pattern */}

      <HeroPattern />

      <Container>

        <div
          className="
            relative
            z-10
            mx-auto
            max-w-5xl
            text-center
          "
        >
          {/* Badge */}

          <div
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
            {badge}
          </div>

          {/* Heading */}

          <h1
            className="
              mt-8
              text-4xl
              font-extrabold
              leading-tight
              text-slate-900
              md:text-5xl
              lg:text-6xl
            "
          >
            {title}

            <span className="block text-blue-700">
              {highlight}
            </span>
          </h1>

          {/* Description */}

          <p
            className="
              mx-auto
              mt-8
              max-w-3xl
              text-lg
              leading-8
              text-slate-600
            "
          >
            {description}
          </p>

          {/* Decorative Line */}

          <div
            className="
              mx-auto
              mt-10
              h-1
              w-32
              rounded-full
              bg-linear-to-r
              from-[#C8A44D]
              via-[#E8C86A]
              to-[#C8A44D]
            "
          />

        </div>

      </Container>

    </section>
  );
};

export default PageHero;