import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaPhoneAlt,
} from "react-icons/fa";

const AboutCTA = () => {
  return (
    <section className="relative overflow-hidden bg-white py-28">

      {/* Background */}

      <div className="absolute inset-0 bg-gradient-to-b from-white via-blue-50/50 to-white" />

      <div className="absolute -left-24 top-0 h-80 w-80 rounded-full bg-blue-300/20 blur-[140px]" />

      <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-[#C8A44D]/10 blur-[140px]" />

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
            duration: .7,
          }}
          className="
            relative
            overflow-hidden
            rounded-[40px]
            bg-gradient-to-br
            from-[#003A99]
            via-[#0A4CC9]
            to-[#012E73]
            px-10
            py-20
            text-center
            shadow-[0_40px_120px_rgba(29,78,216,.25)]
            lg:px-20
          "
        >

          {/* Decorative Glow */}

          <div
            className="
              absolute
              -left-24
              -top-24
              h-72
              w-72
              rounded-full
              bg-white/10
              blur-[120px]
            "
          />

          <div
            className="
              absolute
              -right-20
              bottom-0
              h-72
              w-72
              rounded-full
              bg-[#C8A44D]/20
              blur-[120px]
            "
          />

          {/* Badge */}

          <span
            className="
              inline-flex
              rounded-full
              border
              border-white/20
              bg-white/10
              px-5
              py-2
              text-sm
              font-semibold
              uppercase
              tracking-[0.20em]
              text-[#F6D87A]
            "
          >
            Let's Build Together
          </span>

          {/* Heading */}

          <h2
            className="
              mx-auto
              mt-8
              max-w-4xl
              text-5xl
              font-black
              leading-tight
              tracking-[-0.03em]
              text-white
              lg:text-6xl
            "
          >
            Ready To Transform
            <span className="block">
              Your Business With AI?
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
              text-blue-100
            "
          >
            Whether you're planning enterprise software,
            Artificial Intelligence, workforce development,
            digital transformation or research collaboration,
            Webhead Technologies is ready to partner with you.
          </p>

          {/* Buttons */}

          <div
            className="
              mt-14
              flex
              flex-wrap
              justify-center
              gap-5
            "
          >

            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: .98 }}
            >

              <Link
                to="/contact"
                className="
                  group
                  inline-flex
                  items-center
                  gap-3
                  rounded-2xl
                  bg-white
                  px-8
                  py-5
                  font-bold
                  text-blue-700
                  transition-all
                  duration-300
                  hover:shadow-2xl
                "
              >
                Schedule Consultation

                <FaArrowRight
                  className="
                    transition-transform
                    duration-300
                    group-hover:translate-x-2
                  "
                />

              </Link>

            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: .98 }}
            >

              <Link
                to="/contact"
                className="
                  inline-flex
                  items-center
                  gap-3
                  rounded-2xl
                  border
                  border-white/25
                  bg-white/10
                  px-8
                  py-5
                  font-semibold
                  text-white
                  backdrop-blur-xl
                  transition-all
                  duration-300
                  hover:bg-white/20
                "
              >
                <FaPhoneAlt />

                Contact Our Team

              </Link>

            </motion.div>

          </div>

          {/* Bottom Stats */}

          <div
            className="
              mt-16
              grid
              gap-8
              border-t
              border-white/15
              pt-10
              md:grid-cols-3
            "
          >

            <div>

              <h3 className="text-3xl font-black text-white">
                AI
              </h3>

              <p className="mt-2 text-blue-100">
                Enterprise Intelligence
              </p>

            </div>

            <div>

              <h3 className="text-3xl font-black text-white">
                Cloud
              </h3>

              <p className="mt-2 text-blue-100">
                Scalable Digital Platforms
              </p>

            </div>

            <div>

              <h3 className="text-3xl font-black text-white">
                Research
              </h3>

              <p className="mt-2 text-blue-100">
                Innovation & Collaboration
              </p>

            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
};

export default AboutCTA;