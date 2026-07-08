import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";

const ContactHero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50 pt-40 pb-28">

      {/* Background Glow */}

      <div className="absolute -top-32 -left-32 h-80 w-80 rounded-full bg-blue-500/10 blur-[120px]" />

      <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-[#C8A44D]/10 blur-[120px]" />

      <div className="relative mx-auto max-w-[1450px] px-6 lg:px-10">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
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
              px-5
              py-2
              text-sm
              font-semibold
              uppercase
              tracking-[0.2em]
              text-blue-700
            "
          >
            Contact Us
          </span>

          <h1
            className="
              mt-8
              text-5xl
              font-black
              leading-tight
              tracking-[-0.03em]
              text-slate-900
              lg:text-7xl
            "
          >
            Let's Build the
            <span className="block text-blue-700">
              Future Together
            </span>
          </h1>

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
            Whether you're looking for AI solutions, enterprise software,
            research collaboration, or professional training, our team is
            ready to help transform your ideas into reality.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">

            <Link
              to="/solutions"
              className="
                inline-flex
                items-center
                gap-3
                rounded-2xl
                bg-gradient-to-r
                from-[#003A99]
                to-[#0A4CC9]
                px-8
                py-4
                font-semibold
                text-white
                shadow-xl
                transition
                hover:scale-105
              "
            >
              Explore Solutions
              <FaArrowRight />
            </Link>

            <Link
              to="/about"
              className="
                inline-flex
                items-center
                rounded-2xl
                border
                border-slate-300
                px-8
                py-4
                font-semibold
                text-slate-700
                transition
                hover:border-blue-600
                hover:text-blue-700
              "
            >
              Learn More
            </Link>

          </div>

        </motion.div>

      </div>

    </section>
  );
};

export default ContactHero;