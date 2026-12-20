// src/components/services/Services.jsx
import { motion } from "framer-motion";
import Container from "../common/Container";
import ServiceCard from "./ServiceCard";
import { servicesData } from "./servicesData";

const Services = () => {
  return (
    <section
      id="services"
      className="relative scroll-mt-24 overflow-hidden border-t border-slate-200/90 bg-gradient-to-b from-[#EEF2F7] via-[#F8FAFC] to-[#E6F0FA] py-16 lg:py-20"
    >
      {/* Decorative Ambient Accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-12 h-72 w-72 rounded-full bg-sky-200/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-16 h-72 w-72 rounded-full bg-orange-200/30 blur-3xl"
      />

      <Container className="relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="mx-auto mb-12 max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-300 bg-[#DFF2FF] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0369A1]">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#F26522]"
            />
            Expert-Led Enterprise Solutions
          </span>

          <h2 className="font-display mt-4 text-3xl font-extrabold leading-[1.15] tracking-[-0.03em] text-slate-900 sm:text-4xl lg:text-[42px]">
            Enterprise Technology &amp;{" "}
            <span className="bg-gradient-to-r from-[#F26522] via-[#EA580C] to-[#C81E2B] bg-clip-text text-transparent">
              Innovation
            </span>
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:text-[15px] sm:leading-7">
            Collaborate with our world-class AI scientists, principal engineers,
            and domain researchers driving digital transformation across India and the GCC.
          </p>
        </motion.div>

        {/* 4x2 Symmetrical Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {servicesData.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={index}
            />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Services;