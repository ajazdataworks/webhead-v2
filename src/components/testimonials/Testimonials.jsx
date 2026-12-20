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
      className="relative overflow-hidden border-t border-slate-200/80 bg-gradient-to-b from-[#EEF2F7] via-[#F8FAFC] to-[#EEF2F7] py-16 lg:py-20"
    >
      {/* Subtle Ambient Accents */}
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-sky-200/45 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-orange-200/40 blur-3xl" />

      <Container className="relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="mx-auto mb-10 max-w-2xl text-center lg:mb-12"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-300/80 bg-[#DFF2FF] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0369A1]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F26522]" />
            Expert Success Stories
          </span>

          <h2 className="font-display mt-3 text-3xl font-bold leading-[1.15] tracking-[-0.025em] text-slate-900 sm:text-4xl">
            Trusted by{" "}
            <span className="bg-gradient-to-r from-[#F26522] to-[#EA580C] bg-clip-text text-transparent">
              Industry &amp; Academic Leaders
            </span>
          </h2>

          <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-[15px]">
            Real experiences shared by researchers, enterprise leaders, academic
            professionals, and technology experts collaborating with Webhead
            Technologies.
          </p>
        </motion.div>

        {/* Symmetrical 3 x 2 Grid (All 6 Testimonials) */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {testimonialsData.map((testimonial, index) => (
            <TestimonialCard
              key={testimonial.id}
              testimonial={testimonial}
              index={index}
            />
          ))}
        </div>

        {/* Distinct Trust Strip */}
        <div className="mt-10 rounded-2xl border border-slate-300/90 bg-white px-5 py-4 shadow-[0_8px_24px_rgba(15,23,42,0.05)]">
          <div className="grid grid-cols-2 gap-3 text-center md:grid-cols-4">
            {trustCategories.map((item) => (
              <div
                key={item}
                className="flex items-center justify-center gap-2 rounded-xl border border-slate-200/80 bg-[#F8FAFC] px-3 py-2"
              >
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#F26522]" />
                <span className="text-xs font-semibold text-slate-700">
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