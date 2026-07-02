import { motion } from "framer-motion";
import Container from "../common/Container";
import FeaturedServiceCard from "./FeaturedServiceCard";
import ServiceCard from "./ServiceCard";
import { servicesData } from "./servicesData";

const Services = () => {
  const featured = servicesData[0];
  const topCards = servicesData.slice(1, 3);
  const bottomCards = servicesData.slice(3);

  return (
    <section className="relative overflow-hidden bg-white py-28">
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#dbeafe_0%,transparent_35%)]" />

      <div
        className="
          absolute
          inset-0
          opacity-40
          bg-[linear-gradient(rgba(37,99,235,.06)_1px,transparent_1px),linear-gradient(90deg,rgba(37,99,235,.06)_1px,transparent_1px)]
          bg-[size:36px_36px]
        "
      />

      <Container className="relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-20 max-w-4xl text-center"
        >
          <div className="mb-6 flex items-center justify-center gap-4">
            <span className="h-[2px] w-16 rounded-full bg-[#C8A44D]" />

            <span className="text-sm font-bold uppercase tracking-[0.35em] text-blue-700">
              OUR SERVICES
            </span>

            <span className="h-[2px] w-16 rounded-full bg-[#C8A44D]" />
          </div>

          <h2 className="text-5xl font-black leading-tight text-slate-900 lg:text-6xl">
            Enterprise Technology Solutions
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-9 text-slate-600">
            We empower businesses, institutions and government
            organizations through innovative technology,
            domain expertise and a commitment to excellence.
          </p>
        </motion.div>

        {/* ================= FIRST ROW ================= */}

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Featured Card */}

          <div className="lg:col-span-6">
            <FeaturedServiceCard service={featured} />
          </div>

          {/* Right Side Cards */}

          <div className="grid gap-8 md:grid-cols-2 lg:col-span-6 lg:grid-cols-1">
            {topCards.map((service, index) => (
              <ServiceCard
                key={service.id}
                service={service}
                index={index}
              />
            ))}
          </div>
        </div>

        {/* ================= SECOND ROW ================= */}

        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-5">
          {bottomCards.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={index + 2}
            />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Services;