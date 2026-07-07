import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaDownload,
  FaCheckCircle,
} from "react-icons/fa";

const TrainingCTA = () => {
  return (
    <section className="relative overflow-hidden bg-slate-950 py-28">

      {/* Background */}

      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900" />

      <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-blue-600/20 blur-[150px]" />

      <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-[#C8A44D]/15 blur-[150px]" />

      {/* Grid */}

      <div
        className="
          absolute
          inset-0
          opacity-[0.05]
          [background-image:linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)]
          [background-size:60px_60px]
        "
      />

      <div className="relative mx-auto max-w-[1450px] px-6 lg:px-10">

        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: .8,
          }}
          className="
            overflow-hidden
            rounded-[40px]
            border
            border-white/10
            bg-white/5
            px-8
            py-16
            text-center
            backdrop-blur-xl
            lg:px-20
          "
        >

          {/* Badge */}

          <div
            className="
              inline-flex
              items-center
              gap-3
              rounded-full
              border
              border-[#C8A44D]/30
              bg-[#C8A44D]/10
              px-6
              py-2
            "
          >

            <FaCheckCircle className="text-[#F6D87A]" />

            <span
              className="
                text-sm
                font-semibold
                uppercase
                tracking-[0.25em]
                text-[#F6D87A]
              "
            >
              Begin Your Learning Journey
            </span>

          </div>

          {/* Heading */}

          <h2
            className="
              mt-8
              text-5xl
              font-black
              leading-tight
              tracking-[-0.03em]
              text-white
              lg:text-6xl
            "
          >
            Build Skills That
            <span className="block text-blue-300">
              Shape Tomorrow
            </span>
          </h2>

          {/* Description */}

          <p
            className="
              mx-auto
              mt-8
              max-w-4xl
              text-lg
              leading-9
              text-slate-300
            "
          >
            Whether you're a student, working professional,
            entrepreneur or enterprise, Webhead Academy
            provides future-ready learning experiences
            designed to accelerate careers, improve workforce
            capabilities and prepare organizations for
            digital transformation.
          </p>

          {/* Buttons */}

          <div
            className="
              mt-14
              flex
              flex-wrap
              justify-center
              gap-6
            "
          >

            <Link
              to="/contact"
              className="
                group
                flex
                items-center
                gap-3
                rounded-2xl
                bg-gradient-to-r
                from-[#003A99]
                to-[#0A4CC9]
                px-9
                py-4
                font-semibold
                text-white
                shadow-[0_20px_60px_rgba(29,78,216,.35)]
                transition-all
                duration-300
                hover:-translate-y-1
              "
            >

              Talk To An Advisor

              <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />

            </Link>

            <button
              className="
                group
                flex
                items-center
                gap-3
                rounded-2xl
                border
                border-white/20
                bg-white/10
                px-9
                py-4
                font-semibold
                text-white
                backdrop-blur-xl
                transition-all
                duration-300
                hover:border-blue-400
                hover:bg-white/15
              "
            >

              Download Brochure

              <FaDownload className="transition-transform duration-300 group-hover:-translate-y-1" />

            </button>

          </div>

          {/* Bottom Features */}

          <div
            className="
              mt-16
              grid
              gap-6
              text-left
              md:grid-cols-3
            "
          >

            {[
              "Industry-Aligned Curriculum",
              "Hands-on Projects & Certifications",
              "Career Guidance & Placement Support",
            ].map((item) => (

              <div
                key={item}
                className="
                  flex
                  items-center
                  gap-4
                  rounded-2xl
                  border
                  border-white/10
                  bg-white/5
                  px-6
                  py-5
                "
              >

                <FaCheckCircle className="text-blue-400" />

                <span className="font-medium text-slate-200">
                  {item}
                </span>

              </div>

            ))}

          </div>

        </motion.div>

      </div>

    </section>
  );
};

export default TrainingCTA;