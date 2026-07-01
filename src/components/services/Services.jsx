import { motion } from "framer-motion";
import Container from "../common/Container";
import ServiceCard from "./ServiceCard";
import { servicesData } from "./servicesData";

const Services = () => {
  return (
    <section
      className="
        relative
        overflow-hidden
        bg-gradient-to-b
        from-white
        via-slate-50
        to-white
        py-24
      "
    >
      {/* Background Glow */}

      <div className="absolute left-0 top-32 h-72 w-72 rounded-full bg-blue-100/40 blur-[120px]" />

      <div className="absolute right-0 bottom-20 h-72 w-72 rounded-full bg-[#C8A44D]/10 blur-[120px]" />

      <Container className="relative z-10">
        {/* Header */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-4xl text-center"
        >
          <span
            className="
              inline-flex
              items-center
              rounded-full
              border
              border-blue-200
              bg-blue-50
              px-6
              py-2
              text-xs
              font-bold
              uppercase
              tracking-[0.30em]
              text-blue-700
            "
          >
            OUR SERVICES
          </span>

          <h2
            className="
              mt-6
              text-4xl
              font-black
              leading-tight
              text-slate-900
              lg:text-6xl
            "
          >
            Comprehensive Technology
            <br />
            Solutions For Modern
            <span className="text-blue-700"> Enterprises</span>
          </h2>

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
            We help businesses, educational institutions and government
            organizations accelerate digital transformation through AI,
            Enterprise Software, Cloud Computing, Cyber Security,
            Workforce Development and Applied Research.
          </p>
        </motion.div>

        {/* Services */}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="
            mt-20
            grid
            gap-8
            sm:grid-cols-2
            xl:grid-cols-4
          "
        >
          {servicesData.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={index}
            />
          ))}
        </motion.div>
      </Container>
    </section>
  );
};

export default Services;