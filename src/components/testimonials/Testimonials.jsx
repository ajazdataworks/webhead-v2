import Container from "../common/Container";
import SectionBackground from "../ui/SectionBackground";
import SectionDivider from "../ui/SectionDivider";
import SectionHeading from "../common/SectionHeading";

import FeaturedTestimonial from "./FeaturedTestimonial";
import TestimonialCard from "./TestimonialCard";
import testimonialsData from "./testimonialsData";

const Testimonials = () => {
  const featured = testimonialsData.find(
    (item) => item.featured
  );

  const testimonials = testimonialsData.filter(
    (item) => !item.featured
  );

  return (
    <SectionBackground>

      <section
        className="
          relative
          overflow-hidden
          bg-gradient-to-br
          from-[#081528]
          via-[#0F2D67]
          to-[#081528]
          py-20
          lg:py-28
        "
      >

        {/* Background Glow */}

        <div className="absolute inset-0">

          <div
            className="
              absolute
              -left-40
              top-0
              h-[520px]
              w-[520px]
              rounded-full
              bg-blue-500/15
              blur-[170px]
            "
          />

          <div
            className="
              absolute
              right-0
              bottom-0
              h-[450px]
              w-[450px]
              rounded-full
              bg-[#C8A44D]/10
              blur-[170px]
            "
          />

          <div
            className="
              absolute
              left-1/2
              top-1/2
              h-72
              w-72
              -translate-x-1/2
              -translate-y-1/2
              rounded-full
              bg-blue-400/5
              blur-[150px]
            "
          />

        </div>

        <Container>

          <SectionHeading
            badge="CLIENT SUCCESS STORIES"
            title="Trusted by"
            highlight="Industry Leaders"
            subtitle="Real experiences shared by researchers, enterprise leaders, academic professionals and technology experts who have collaborated with Webhead Technologies."
            dark
          />

          <SectionDivider
            width="sm"
            icon
            className="py-10"
          />

          {/* Featured Testimonial */}

          <div
            className="
              mx-auto
              max-w-6xl
            "
          >

            <FeaturedTestimonial
              testimonial={featured}
            />

          </div>

          {/* Testimonials Grid */}

        {/* Testimonials Grid */}

<div
  className="
    mt-16
    grid
    gap-8
    sm:grid-cols-2
    xl:grid-cols-3
  "
>

  {testimonials.map((testimonial) => (

    <TestimonialCard
      key={testimonial.id}
      testimonial={testimonial}
    />

  ))}

</div>

          
          {/* Trust Strip */}

          <div
            className="
              relative
              mt-20
              overflow-hidden
              rounded-3xl
              border
              border-white/10
              bg-white/5
              px-8
              py-8
              backdrop-blur-xl
            "
          >

            {/* Gold Glow */}

            <div
              className="
                absolute
                -right-16
                -top-16
                h-40
                w-40
                rounded-full
                bg-[#C8A44D]/15
                blur-[100px]
              "
            />

            <div
              className="
                relative
                grid
                gap-8
                text-center
                md:grid-cols-4
              "
            >

              {[
                "Academic Institutions",
                "Enterprise Organizations",
                "Research Collaborations",
                "Technology Professionals",
              ].map((item) => (

                <div
                  key={item}
                  className="
                    flex
                    items-center
                    justify-center
                    gap-3
                  "
                >

                  <div
                    className="
                      h-3
                      w-3
                      rounded-full
                      bg-[#F4D06F]
                      shadow-[0_0_15px_rgba(244,208,111,.8)]
                    "
                  />

                  <span
                    className="
                      font-semibold
                      tracking-wide
                      text-blue-100
                    "
                  >
                    {item}
                  </span>

                </div>

              ))}

            </div>

          </div>

        </Container>

        {/* Bottom Golden Divider */}

        <div
          className="
            absolute
            bottom-0
            left-0
            h-px
            w-full
            bg-gradient-to-r
            from-transparent
            via-[#C8A44D]
            to-transparent
          "
        />

      </section>

    </SectionBackground>
  );
};

export default Testimonials;