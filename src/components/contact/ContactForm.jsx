import { motion } from "framer-motion";
import { FaPaperPlane } from "react-icons/fa";

const ContactForm = () => {
  return (
    <section className="relative bg-slate-50 py-24">

      <div className="mx-auto max-w-[900px] px-6 lg:px-10">

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="
            rounded-[32px]
            border
            border-slate-200
            bg-white
            p-8
            shadow-[0_20px_60px_rgba(15,23,42,.08)]
            lg:p-12
          "
        >

          <div className="mb-10 text-center">

            <span
              className="
                inline-flex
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
              Send Message
            </span>

            <h2
              className="
                mt-6
                text-4xl
                font-black
                text-slate-900
              "
            >
              Tell Us About Your Project
            </h2>

            <p className="mt-4 text-lg text-slate-600">
              Fill out the form below and our team will contact you within one business day.
            </p>

          </div>

          <form className="space-y-6">

            <div className="grid gap-6 md:grid-cols-2">

              <input
                type="text"
                placeholder="Full Name"
                className="
                  rounded-xl
                  border
                  border-slate-300
                  px-5
                  py-4
                  outline-none
                  transition
                  focus:border-blue-600
                "
              />

              <input
                type="email"
                placeholder="Email Address"
                className="
                  rounded-xl
                  border
                  border-slate-300
                  px-5
                  py-4
                  outline-none
                  transition
                  focus:border-blue-600
                "
              />

            </div>

            <div className="grid gap-6 md:grid-cols-2">

              <input
                type="tel"
                placeholder="Phone Number"
                className="
                  rounded-xl
                  border
                  border-slate-300
                  px-5
                  py-4
                  outline-none
                  transition
                  focus:border-blue-600
                "
              />

              <select
                className="
                  rounded-xl
                  border
                  border-slate-300
                  px-5
                  py-4
                  outline-none
                  transition
                  focus:border-blue-600
                "
              >
                <option>Select Service</option>
                <option>AI Solutions</option>
                <option>Software Development</option>
                <option>Research Collaboration</option>
                <option>Corporate Training</option>
                <option>Consulting</option>
              </select>

            </div>

            <input
              type="text"
              placeholder="Company / Organization"
              className="
                w-full
                rounded-xl
                border
                border-slate-300
                px-5
                py-4
                outline-none
                transition
                focus:border-blue-600
              "
            />

            <textarea
              rows="6"
              placeholder="Tell us about your project..."
              className="
                w-full
                rounded-xl
                border
                border-slate-300
                px-5
                py-4
                outline-none
                transition
                focus:border-blue-600
                resize-none
              "
            />

            <button
              type="submit"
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
                shadow-lg
                transition
                hover:scale-105
              "
            >
              Send Message
              <FaPaperPlane />
            </button>

          </form>

        </motion.div>

      </div>

    </section>
  );
};

export default ContactForm;