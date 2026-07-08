import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

const ContactCTA = () => {
  return (
    <section className="relative overflow-hidden bg-slate-900 py-24">

      {/* Background Glow */}

      <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-blue-600/20 blur-[120px]" />

      <div className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-[#C8A44D]/15 blur-[120px]" />

      <div className="relative mx-auto max-w-[1450px] px-6 lg:px-10">

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="
            rounded-[36px]
            border
            border-white/10
            bg-white/5
            p-10
            backdrop-blur-xl
            lg:p-16
          "
        >

          <div className="mx-auto max-w-5xl text-center">

            <span
              className="
                inline-flex
                rounded-full
                border
                border-blue-400/30
                bg-blue-500/10
                px-5
                py-2
                text-sm
                font-semibold
                uppercase
                tracking-[0.2em]
                text-blue-300
              "
            >
              Contact Webhead Technologies
            </span>

            <h2
              className="
                mt-8
                text-4xl
                font-black
                leading-tight
                text-white
                lg:text-6xl
              "
            >
              Let's Build Something
              <span className="block text-[#C8A44D]">
                Extraordinary Together
              </span>
            </h2>

            <p
              className="
                mx-auto
                mt-8
                max-w-3xl
                text-lg
                leading-8
                text-slate-300
              "
            >
              Reach out to our team for AI solutions, enterprise software,
              research collaboration, digital transformation and professional
              training services.
            </p>

            {/* Contact Information */}

            <div className="mt-12 grid gap-8 text-left lg:grid-cols-2">

              {/* Hyderabad Office */}

              <div className="rounded-2xl border border-white/10 bg-white/5 p-6">

                <div className="flex items-center gap-3 text-[#C8A44D]">

                  <FaMapMarkerAlt />

                  <h3 className="text-lg font-bold">
                    South India Office
                  </h3>

                </div>

                <p className="mt-4 leading-7 text-slate-300">
                  Webhead Technologies
                  <br />
                  Bazaar Ghat Road,
                  <br />
                  Nampally,
                  <br />
                  Hyderabad - 500001
                  <br />
                  Telangana, India
                </p>

              </div>

              {/* Srinagar Office */}

              <div className="rounded-2xl border border-white/10 bg-white/5 p-6">

                <div className="flex items-center gap-3 text-[#C8A44D]">

                  <FaMapMarkerAlt />

                  <h3 className="text-lg font-bold">
                    North India Office
                  </h3>

                </div>

                <p className="mt-4 leading-7 text-slate-300">
                  Webhead Technologies
                  <br />
                  Kawoosa Plaza,
                  <br />
                  Nowhatta Chowk,
                  <br />
                  Srinagar - 190002
                  <br />
                  Jammu & Kashmir, India
                </p>

              </div>

            </div>

            {/* Contact Details */}

            <div className="mt-12 grid gap-8 text-left md:grid-cols-2">

              <div>

                <div className="mb-4 flex items-center gap-3 text-[#C8A44D]">

                  <FaPhoneAlt />

                  <h3 className="font-bold">
                    Phone Numbers
                  </h3>

                </div>

                <a
                  href="tel:+919103554208"
                  className="block text-slate-300 hover:text-white"
                >
                  +91 9103554208
                </a>

                <a
                  href="tel:+97455043779"
                  className="block mt-2 text-slate-300 hover:text-white"
                >
                  +974 5504 3779
                </a>

                <a
                  href="tel:+916006901165"
                  className="block mt-2 text-slate-300 hover:text-white"
                >
                  +91 60069 01165
                </a>

              </div>

              <div>

                <div className="mb-4 flex items-center gap-3 text-[#C8A44D]">

                  <FaEnvelope />

                  <h3 className="font-bold">
                    Email Address
                  </h3>

                </div>

                <a
                  href="mailto:info@webhead.co.in"
                  className="block text-slate-300 hover:text-white"
                >
                  info@webhead.co.in
                </a>

                <a
                  href="mailto:jobs@webhead.co.in"
                  className="block mt-2 text-slate-300 hover:text-white"
                >
                  jobs@webhead.co.in
                </a>

                <a
                  href="mailto:enquiry@webhead.co.in"
                  className="block mt-2 text-slate-300 hover:text-white"
                >
                  enquiry@webhead.co.in
                </a>

              </div>

            </div>

            {/* Buttons */}

            <div className="mt-14 flex flex-col items-center justify-center gap-5 sm:flex-row">

              <Link
                to="/contact"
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
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:shadow-2xl
                "
              >
                Schedule Consultation
                <FaArrowRight />
              </Link>

              <Link
                to="/solutions"
                className="
                  inline-flex
                  items-center
                  rounded-2xl
                  border
                  border-white/20
                  px-8
                  py-4
                  font-semibold
                  text-white
                  transition-all
                  duration-300
                  hover:border-[#C8A44D]
                  hover:text-[#C8A44D]
                "
              >
                Explore Solutions
              </Link>

            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
};

export default ContactCTA;