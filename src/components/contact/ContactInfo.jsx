import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaClock,
} from "react-icons/fa";
import Container from "../common/Container";

const contactDetails = [
  {
    icon: FaEnvelope,
    title: "Email Address",
    value: "info@webhead.co.in",
    href: "mailto:info@webhead.co.in",
    description: "jobs@webhead.co.in • enquiry@webhead.co.in",
    tone: {
      icon: "border-orange-300 bg-orange-50 text-[#F26522] group-hover:bg-[#F26522] group-hover:text-white",
      bar: "from-[#F26522] via-[#EA580C] to-[#C81E2B]",
      value: "text-[#F26522] hover:text-[#C81E2B]",
      dot: "bg-[#F26522]",
    },
  },
  {
    icon: FaPhoneAlt,
    title: "Contact Numbers",
    value: "+91 9103554208",
    href: "tel:+919103554208",
    description: "+974 5504 3779 • +91 60069 01165",
    tone: {
      icon: "border-sky-300 bg-[#DFF2FF] text-[#0369A1] group-hover:bg-[#0369A1] group-hover:text-white",
      bar: "from-[#0369A1] via-sky-500 to-blue-600",
      value: "text-[#0369A1] hover:text-[#F26522]",
      dot: "bg-[#0369A1]",
    },
  },
  {
    icon: FaMapMarkerAlt,
    title: "Office Locations",
    value: "Hyderabad & Srinagar",
    href: null,
    description:
      "South India Office (Hyderabad) • North India Office (Srinagar)",
    tone: {
      icon: "border-rose-300 bg-rose-50 text-[#C81E2B] group-hover:bg-[#C81E2B] group-hover:text-white",
      bar: "from-[#C81E2B] via-rose-500 to-[#F26522]",
      value: "text-slate-900",
      dot: "bg-[#C81E2B]",
    },
  },
  {
    icon: FaClock,
    title: "Business Hours",
    value: "Monday – Saturday",
    href: null,
    description: "09:00 AM – 06:00 PM (IST)",
    tone: {
      icon: "border-emerald-300 bg-emerald-50 text-emerald-700 group-hover:bg-emerald-600 group-hover:text-white",
      bar: "from-emerald-600 via-teal-500 to-[#0369A1]",
      value: "text-slate-900",
      dot: "bg-emerald-600",
    },
  },
];

const ContactInfo = () => {
  return (
    <section className="relative overflow-hidden border-t border-slate-200/90 bg-gradient-to-b from-[#EEF2F7] via-[#F8FAFC] to-[#E6F0FA] py-10 lg:py-12">
      {/* Subtle Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-sky-200/45 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-orange-200/40 blur-3xl"
      />

      <Container className="relative z-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="mx-auto mb-7 max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-300/80 bg-[#DFF2FF] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0369A1]">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#F26522]"
            />
            Contact Information
          </span>

          <h2 className="font-display mt-3 text-3xl font-extrabold leading-[1.14] tracking-[-0.025em] text-slate-900 sm:text-4xl">
            Get In Touch With{" "}
            <span className="bg-gradient-to-r from-[#F26522] via-[#EA580C] to-[#C81E2B] bg-clip-text text-transparent">
              Webhead Technologies
            </span>
          </h2>

          <p className="mt-2.5 text-sm leading-6 text-slate-600 sm:text-[15px]">
            We are here to assist you with AI solutions, enterprise software,
            digital transformation, research paper &amp; deep learning
            collaboration, and professional training.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 lg:gap-5">
          {contactDetails.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.3,
                  delay: index * 0.04,
                  ease: "easeOut",
                }}
                whileHover={{ y: -3 }}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border-2 border-slate-300 bg-white shadow-[0_8px_24px_rgba(15,23,42,0.06)] transition-all duration-200 hover:border-[#0369A1] hover:shadow-[0_14px_32px_rgba(15,23,42,0.11)]"
              >
                <div
                  aria-hidden="true"
                  className={`h-1.5 w-full bg-gradient-to-r ${item.tone.bar}`}
                />

                <div className="flex items-center justify-between gap-2 border-b border-slate-200 bg-[#F8FAFC] px-4 py-3">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border text-sm transition-colors duration-200 ${item.tone.icon}`}
                    >
                      <Icon />
                    </div>
                    <h3 className="font-display truncate text-sm font-bold text-slate-900">
                      {item.title}
                    </h3>
                  </div>
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 shrink-0 rounded-full ${item.tone.dot}`}
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between px-4 py-4">
                  <div>
                    {item.href ? (
                      <a
                        href={item.href}
                        className={`font-display break-all text-base font-bold transition-colors ${item.tone.value}`}
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p
                        className={`font-display text-base font-bold ${item.tone.value}`}
                      >
                        {item.value}
                      </p>
                    )}

                    <p className="mt-2 text-xs leading-5 text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};

export default ContactInfo;