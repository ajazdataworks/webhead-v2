import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";
import Container from "../common/Container";

const offices = [
  {
    badge: "South India Office",
    lines: [
      "Webhead Technologies",
      "Bazaar Ghat Road,",
      "Nampally,",
      "Hyderabad - 500001",
      "Telangana, India",
    ],
    tone: "border-orange-300 bg-orange-50 text-[#F26522]",
  },
  {
    badge: "North India Office",
    lines: [
      "Webhead Technologies",
      "Kawoosa Plaza,",
      "Nowhatta Chowk,",
      "Srinagar - 190002",
      "Jammu & Kashmir, India",
    ],
    tone: "border-sky-300 bg-[#DFF2FF] text-[#0369A1]",
  },
];

const phones = [
  { label: "+91 9103554208", href: "tel:+919103554208" },
  { label: "+974 5504 3779", href: "tel:+97455043779" },
  { label: "+91 60069 01165", href: "tel:+916006901165" },
];

const emails = [
  { label: "info@webhead.co.in", href: "mailto:info@webhead.co.in" },
  { label: "jobs@webhead.co.in", href: "mailto:jobs@webhead.co.in" },
  { label: "enquiry@webhead.co.in", href: "mailto:enquiry@webhead.co.in" },
];

const ContactCTA = () => {
  return (
    <section className="relative overflow-hidden border-t border-slate-200/90 bg-gradient-to-br from-[#E3F1FF] via-[#F8FAFC] to-[#FFF3EB] py-12 lg:py-16">
      {/* Subtle Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-sky-300/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-[#F26522]/20 blur-3xl"
      />

      <Container className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="relative overflow-hidden rounded-3xl border-2 border-slate-300/90 bg-white px-6 py-8 shadow-[0_16px_42px_rgba(15,23,42,0.08)] sm:px-9 lg:px-12 lg:py-10"
        >
          {/* Top Tri-Color Bar */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#0369A1] via-[#F26522] to-[#C81E2B]"
          />

          <div className="mx-auto max-w-4xl text-center">
            <div className="flex flex-wrap items-center justify-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-sky-300 bg-[#DFF2FF] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0369A1]">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#F26522]"
                />
                Contact Webhead Technologies
              </span>
              <span className="inline-flex rounded-full bg-[#C81E2B] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white shadow-xs">
                India &amp; GCC
              </span>
            </div>

            <h2 className="font-display mt-4 text-3xl font-extrabold leading-[1.14] tracking-[-0.025em] text-slate-900 sm:text-4xl lg:text-5xl">
              Let&apos;s Build Something{" "}
              <span className="bg-gradient-to-r from-[#F26522] via-[#EA580C] to-[#C81E2B] bg-clip-text text-transparent">
                Extraordinary Together
              </span>
            </h2>

            <p className="mx-auto mt-3 max-w-3xl text-sm leading-6 text-slate-600 sm:text-[15px] sm:leading-7">
              Reach out to our team for AI solutions, enterprise software,
              research paper &amp; deep learning collaboration, digital
              transformation, and professional training services.
            </p>
          </div>

          {/* Offices */}
          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            {offices.map((office) => (
              <div
                key={office.badge}
                className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5"
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-xl border text-sm ${office.tone}`}
                  >
                    <FaMapMarkerAlt />
                  </span>
                  <h3 className="font-display text-base font-bold text-slate-900">
                    {office.badge}
                  </h3>
                </div>

                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {office.lines.map((line, i) => (
                    <span key={line}>
                      {line}
                      {i < office.lines.length - 1 && <br />}
                    </span>
                  ))}
                </p>
              </div>
            ))}
          </div>

          {/* Phones & Emails */}
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
              <div className="flex items-center gap-2.5 text-sm font-bold text-slate-900">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-sky-300 bg-[#DFF2FF] text-xs text-[#0369A1]">
                  <FaPhoneAlt />
                </span>
                <span>Phone Numbers</span>
              </div>

              <div className="mt-3 space-y-1.5 text-sm">
                {phones.map((phone) => (
                  <a
                    key={phone.href}
                    href={phone.href}
                    className="block font-medium text-slate-700 transition hover:text-[#F26522]"
                  >
                    {phone.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
              <div className="flex items-center gap-2.5 text-sm font-bold text-slate-900">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-orange-300 bg-orange-50 text-xs text-[#F26522]">
                  <FaEnvelope />
                </span>
                <span>Email Addresses</span>
              </div>

              <div className="mt-3 space-y-1.5 text-sm">
                {emails.map((mail) => (
                  <a
                    key={mail.href}
                    href={mail.href}
                    className="block font-medium text-slate-700 transition hover:text-[#0369A1]"
                  >
                    {mail.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event("open-consultation"))}
              className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#F26522] to-[#EA580C] px-7 py-3 text-sm font-semibold text-white shadow-[0_8px_22px_rgba(242,101,34,0.32)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(242,101,34,0.44)] sm:w-auto"
            >
              <span>Schedule Consultation</span>
              <FaArrowRight className="text-xs transition-transform duration-200 group-hover:translate-x-1" />
            </button>

            <Link
              to="/solutions"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-slate-300 bg-[#F8FAFC] px-7 py-3 text-sm font-semibold text-slate-800 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0369A1] hover:bg-white hover:text-[#0369A1] sm:w-auto"
            >
              <span>Explore Solutions</span>
            </Link>
          </div>
        </motion.div>
      </Container>
    </section>
  );
};

export default ContactCTA;