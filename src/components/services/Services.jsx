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
    <section
      className="
        relative
        overflow-hidden
        bg-gradient-to-br
        from-[#06132D]
        via-[#0A2C73]
        to-[#020B1F]
        py-28
      "
    >
      {/* Background */}

      <div
        className="
          absolute
          inset-0
          bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,.20),transparent_40%)]
        "
      />

      <div
        className="
          absolute
          left-0
          bottom-0
          h-[420px]
          w-[420px]
          rounded-full
          bg-[#2563EB]/10
          blur-[160px]
        "
      />

      <div
        className="
          absolute
          right-0
          top-0
          h-[360px]
          w-[360px]
          rounded-full
          bg-[#F4D06F]/10
          blur-[140px]
        "
      />

      {/* Enterprise Grid */}

      <div
        className="
          absolute
          inset-0
          opacity-[0.04]
          [background-image:linear-gradient(rgba(255,255,255,.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.12)_1px,transparent_1px)]
          [background-size:60px_60px]
        "
      />

      <Container className="relative z-10">

        {/* Header */}

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mx-auto mb-20 max-w-5xl text-center"
        >
          {/* Badge */}

          <div
            className="
              inline-flex
              items-center
              gap-4
              rounded-full
              border
              border-white/10
              bg-white/10
              px-7
              py-3
              backdrop-blur-xl
            "
          >
            <span className="h-[2px] w-10 bg-[#F4D06F]" />

            <span
              className="
                text-xs
                font-bold
                uppercase
                tracking-[0.35em]
                text-[#F4D06F]
              "
            >
              OUR SERVICES
            </span>

            <span className="h-[2px] w-10 bg-[#F4D06F]" />
          </div>

          {/* Heading */}

          <h2
            className="
              mt-8
              text-4xl
              font-black
              leading-tight
              text-white
              md:text-5xl
              lg:text-6xl
            "
          >
            Enterprise
            <span className="block text-[#F4D06F]">
              Technology Solutions
            </span>
          </h2>

          {/* Description */}

          <p
            className="
              mx-auto
              mt-8
              max-w-3xl
              text-lg
              leading-9
              text-blue-100/85
            "
          >
            Helping enterprises, educational institutions,
            healthcare organizations and government agencies
            accelerate growth through Artificial Intelligence,
            Cloud Computing, Cybersecurity, Workforce Solutions,
            Professional Education and Strategic Consulting.
          </p>
        </motion.div>

        {/* FIRST ROW */}

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">

          <div className="lg:col-span-6">
            <FeaturedServiceCard service={featured} />
          </div>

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

        {/* SECOND ROW */}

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

      {/* Bottom Divider */}

      <div
        className="
          absolute
          bottom-0
          left-0
          h-px
          w-full
          bg-gradient-to-r
          from-transparent
          via-[#F4D06F]
          to-transparent
        "
      />

    </section>
  );
};

export default Services;