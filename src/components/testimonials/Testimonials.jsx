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
          bg-linear-to-br
          from-white
          via-slate-50
          to-blue-50/20
          py-16
          lg:py-20
        "
      >

        {/* Background Glow */}

        <div
          className="
            absolute
            -left-28
            top-10
            h-80
            w-80
            rounded-full
            bg-blue-100/20
            blur-[140px]
          "
        />

        <div
          className="
            absolute
            -right-24
            bottom-0
            h-80
            w-80
            rounded-full
            bg-[#C8A44D]/10
            blur-[150px]
          "
        />

        <Container>

          <SectionHeading
            badge="CLIENT SUCCESS STORIES"
            title="Trusted by Organizations"
            highlight="Across India & GCC"
            subtitle="Our commitment to excellence, innovation and long-term partnerships has earned the trust of academic institutions, enterprises and industry professionals across multiple sectors."
          />

          <SectionDivider
            width="sm"
            icon
            className="py-8"
          />

          {/* Featured Testimonial */}

          <div className="mt-10">
            <FeaturedTestimonial
              testimonial={featured}
            />
          </div>

          {/* Testimonials Grid */}

          <div
            className="
              mt-12
              grid
              gap-6
              md:grid-cols-2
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

        </Container>

      </section>

    </SectionBackground>
  );
};

export default Testimonials;