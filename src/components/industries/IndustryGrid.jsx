import { motion } from "framer-motion";
import IndustryCard from "./IndustryCard";
import industriesData from "../../data/industriesData";

const IndustryGrid = () => {
  return (
    <section className="relative overflow-hidden bg-white py-28">

      {/* Background Glow */}

      <div className="absolute -top-32 left-0 h-96 w-96 rounded-full bg-blue-100/30 blur-[130px]" />

      <div className="absolute -bottom-32 right-0 h-96 w-96 rounded-full bg-[#C8A44D]/10 blur-[130px]" />

      {/* Grid Pattern */}

      <div
        className="
          absolute
          inset-0
          opacity-[0.04]
          bg-[linear-gradient(rgba(37,99,235,.3)_1px,transparent_1px),linear-gradient(90deg,rgba(37,99,235,.3)_1px,transparent_1px)]
          bg-[size:34px_34px]
        "
      />

      <div className="relative z-20 mx-auto max-w-7xl px-6 lg:px-8">

        {/* Section Heading */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-20 max-w-4xl text-center"
        >

          <span
            className="
              inline-flex
              rounded-full
              bg-blue-50
              px-5
              py-2
              text-sm
              font-bold
              uppercase
              tracking-[0.20em]
              text-blue-700
            "
          >
            OUR EXPERTISE
          </span>

          <h2
            className="
              mt-7
              text-4xl
              font-black
              leading-tight
              tracking-[-0.03em]
              text-slate-900
              md:text-5xl
            "
          >
            Empowering Every Industry
            <span className="block text-blue-700">
              Through Intelligent Technology
            </span>
          </h2>

          <p
            className="
              mx-auto
              mt-7
              max-w-3xl
              text-lg
              leading-9
              text-slate-600
            "
          >
            From healthcare and education to manufacturing,
            banking, hospitality and government, Webhead
            Technologies delivers secure, scalable and
            AI-driven digital solutions tailored to the
            unique challenges of every industry.
          </p>

        </motion.div>

        {/* Industry Cards */}

        <div
          className="
            grid
            gap-8
            md:grid-cols-2
            xl:grid-cols-3
          "
        >
          {industriesData.map((industry, index) => (
            <IndustryCard
              key={industry.id}
              industry={industry}
              index={index}
            />
          ))}
        </div>

      </div>

    </section>
  );
};

export default IndustryGrid;