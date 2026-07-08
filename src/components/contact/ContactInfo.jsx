import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaClock,
} from "react-icons/fa";

const contactDetails = [
  {
    icon: <FaEnvelope />,
    title: "Email Address",
    value: "info@webhead.co.in",
    description: "jobs@webhead.co.in • enquiry@webhead.co.in",
  },
  {
    icon: <FaPhoneAlt />,
    title: "Contact Numbers",
    value: "+91 9103554208",
    description: "+974 5504 3779 • +91 60069 01165",
  },
  {
    icon: <FaMapMarkerAlt />,
    title: "Office Locations",
    value: "Hyderabad & Srinagar",
    description:
      "South India Office (Hyderabad) • North India Office (Srinagar)",
  },
  {
    icon: <FaClock />,
    title: "Business Hours",
    value: "Monday – Saturday",
    description: "09:00 AM – 06:00 PM (IST)",
  },
];

const ContactInfo = () => {
  return (
    <section className="relative bg-white py-24 overflow-hidden">

      {/* Background */}

      <div className="absolute inset-0 bg-gradient-to-b from-slate-50 via-white to-slate-50" />

      <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-blue-200/20 blur-[120px]" />

      <div className="absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-[#C8A44D]/10 blur-[120px]" />

      <div className="relative mx-auto max-w-[1450px] px-6 lg:px-10">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center"
        >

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
            Contact Information
          </span>

          <h2
            className="
              mt-6
              text-4xl
              font-black
              text-slate-900
              lg:text-5xl
            "
          >
            Get In Touch With
            <span className="block text-blue-700">
              Webhead Technologies
            </span>
          </h2>

          <p
            className="
              mt-6
              text-lg
              leading-8
              text-slate-600
            "
          >
            We are here to assist you with AI solutions,
            enterprise software, digital transformation,
            research collaboration and professional training.
          </p>

        </motion.div>

        {/* Cards */}

        <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-4">

          {contactDetails.map((item, index) => (

            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
              }}
              whileHover={{
                y: -10,
              }}
              className="
                group
                rounded-3xl
                border
                border-slate-200
                bg-white
                p-8
                shadow-lg
                transition-all
                duration-300
                hover:border-blue-200
                hover:shadow-[0_25px_60px_rgba(29,78,216,.12)]
              "
            >

              <div
                className="
                  flex
                  h-16
                  w-16
                  items-center
                  justify-center
                  rounded-2xl
                  bg-gradient-to-br
                  from-blue-600
                  to-blue-800
                  text-2xl
                  text-white
                  transition-transform
                  duration-300
                  group-hover:scale-110
                "
              >
                {item.icon}
              </div>

              <h3
                className="
                  mt-6
                  text-xl
                  font-bold
                  text-slate-900
                "
              >
                {item.title}
              </h3>

              <p
                className="
                  mt-3
                  font-semibold
                  text-blue-700
                  break-words
                "
              >
                {item.value}
              </p>

              <p
                className="
                  mt-3
                  leading-7
                  text-slate-600
                "
              >
                {item.description}
              </p>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default ContactInfo;