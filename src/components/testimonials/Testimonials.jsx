import { motion } from "framer-motion";
import Container from "../common/Container";
import TestimonialCard from "./TestimonialCard";
import testimonialsData from "./testimonialsData";

const trustCategories = [
  "Academic Institutions",
  "Enterprise Organizations",
  "Research Collaborations",
  "Technology Professionals",
];

const Testimonials = () => {
  return (
    <section
      id="testimonials"
      className="relative overflow-hidden border-t border-[#E0CCB8] py-10 lg:py-12"
    >
      {/* Subtle Warm Ambient Accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-10 h-64 w-64 rounded-full bg-amber-200/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-10 h-64 w-64 rounded-full bg-orange-200/30 blur-3xl"
      />

      <Container className="relative z-10">
        {/* Compact Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="mx-auto mb-6 max-w-2xl text-center lg:mb-7"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-300/80 bg-[#DFF2FF] px-3 py-0.5 text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#0369A1]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F26522]" />
            Expert Success Stories
          </span>

          <h2 className="font-display mt-2.5 text-2xl font-bold leading-[1.15] tracking-[-0.025em] text-slate-900 sm:text-3xl lg:text-[34px]">
            Trusted by{" "}
            <span className="bg-gradient-to-r from-[#F26522] to-[#EA580C] bg-clip-text text-transparent">
              Industry &amp; Academic Leaders
            </span>
          </h2>

          <p className="mt-2 text-xs leading-5 text-slate-600 sm:text-sm sm:leading-6">
            Real experiences shared by researchers, enterprise leaders, academic
            professionals, and technology experts collaborating with Webhead
            Technologies.
          </p>
        </motion.div>

        {/* Compact Symmetrical 3 x 2 Grid (All 6 Testimonials) */}
        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:grid-cols-3 lg:gap-4">
          {testimonialsData.map((testimonial, index) => (
            <TestimonialCard
              key={testimonial.id}
              testimonial={testimonial}
              index={index}
            />
          ))}
        </div>

        {/* Compact Trust Strip */}
        <div className="mt-6 rounded-xl border border-[#E0CCB8] bg-white px-4 py-2.5 shadow-[0_6px_18px_rgba(92,58,33,0.05)]">
          <div className="grid grid-cols-2 gap-2.5 text-center md:grid-cols-4">
            {trustCategories.map((item) => (
              <div
                key={item}
                className="flex items-center justify-center gap-2 rounded-lg border border-[#EADBC8] bg-[#FAF3EB]/75 px-3 py-1.5"
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F26522]" />
                <span className="text-[11.5px] font-semibold text-slate-700">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Testimonials;