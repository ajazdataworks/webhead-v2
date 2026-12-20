import { useState } from "react";
import { motion } from "framer-motion";
import { FaPaperPlane, FaShieldAlt, FaCheckCircle } from "react-icons/fa";
import Container from "../common/Container";

const inputClass =
  "w-full rounded-xl border-2 border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition duration-200 focus:border-[#0369A1] focus:bg-white focus:ring-2 focus:ring-sky-100";

const labelClass =
  "mb-1.5 block text-xs font-bold uppercase tracking-[0.08em] text-slate-700";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    service: "",
    company: "",
    message: "",
    website: "",
  });

  const [status, setStatus] = useState({
    type: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    if (status.message) {
      setStatus({ type: "", message: "" });
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (isSubmitting) return;

    setIsSubmitting(true);
    setStatus({ type: "", message: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          result.message ||
            "We couldn't send your message. Please try again."
        );
      }

      setStatus({
        type: "success",
        message:
          "Thank you! Your message has been sent successfully. Our team will contact you soon.",
      });

      setFormData({
        fullName: "",
        email: "",
        phone: "",
        service: "",
        company: "",
        message: "",
        website: "",
      });
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error.message ||
          "Unable to send your message right now. Please try again later.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="relative overflow-hidden border-t border-slate-200/90 bg-gradient-to-b from-[#EEF2F7] via-[#F8FAFC] to-[#E6F0FA] py-10 lg:py-12">
      {/* Subtle Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-12 h-72 w-72 rounded-full bg-sky-200/45 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-12 h-72 w-72 rounded-full bg-orange-200/40 blur-3xl"
      />

      <Container className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl border-2 border-slate-300/90 bg-white shadow-[0_16px_42px_rgba(15,23,42,0.08)]"
        >
          {/* Top Tri-Color Bar */}
          <div
            aria-hidden="true"
            className="h-1.5 w-full bg-gradient-to-r from-[#0369A1] via-[#F26522] to-[#C81E2B]"
          />

          <div className="p-6 sm:p-8 lg:p-10">
            {/* Header */}
            <div className="mb-7 text-center">
              <div className="flex flex-wrap items-center justify-center gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-sky-300 bg-[#DFF2FF] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0369A1]">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[#F26522]"
                  />
                  Send Message
                </span>
                <span className="inline-flex rounded-full bg-[#C81E2B] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white shadow-xs">
                  1-Day Response
                </span>
              </div>

              <h2 className="font-display mt-3.5 text-3xl font-extrabold leading-[1.14] tracking-[-0.025em] text-slate-900 sm:text-4xl">
                Tell Us About Your{" "}
                <span className="bg-gradient-to-r from-[#F26522] via-[#EA580C] to-[#C81E2B] bg-clip-text text-transparent">
                  Project or Research
                </span>
              </h2>

              <p className="mx-auto mt-2.5 max-w-2xl text-sm leading-6 text-slate-600 sm:text-[15px]">
                Fill out the form below for enterprise AI, software engineering,
                corporate training, or Master&apos;s and PhD research paper
                collaboration.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Honeypot field for basic bot detection */}
              <div className="absolute -left-[10000px]" aria-hidden="true">
                <label htmlFor="contact-website">Leave this field empty</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.website}
                  onChange={handleChange}
                />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label htmlFor="contact-fullName" className={labelClass}>
                    Full Name *
                  </label>
                  <input
                    id="contact-fullName"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    placeholder="Enter your full name"
                    required
                    maxLength={100}
                    value={formData.fullName}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className={labelClass}>
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@organization.com"
                    required
                    maxLength={254}
                    value={formData.email}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label htmlFor="contact-phone" className={labelClass}>
                    Phone Number (Optional)
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+91 / +974 ..."
                    maxLength={30}
                    value={formData.phone}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="contact-service" className={labelClass}>
                    Select Service *
                  </label>
                  <select
                    id="contact-service"
                    name="service"
                    required
                    value={formData.service}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    <option value="">Select Service</option>
                    <option value="AI Solutions">AI Solutions</option>
                    <option value="Software Development">
                      Software Development
                    </option>
                    <option value="Research Collaboration">
                      Research Collaboration
                    </option>
                    <option value="Corporate Training">Corporate Training</option>
                    <option value="Consulting">Consulting</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="contact-company" className={labelClass}>
                  Company / University / Organization (Optional)
                </label>
                <input
                  id="contact-company"
                  name="company"
                  type="text"
                  autoComplete="organization"
                  placeholder="Organization or academic institution"
                  maxLength={150}
                  value={formData.company}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="contact-message" className={labelClass}>
                  Project or Research Details *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  placeholder="Share your scope, domain (e.g., LULC, Geoscience, Brain Tumor Detection, Plant Pathology), or timeline..."
                  required
                  minLength={10}
                  maxLength={5000}
                  value={formData.message}
                  onChange={handleChange}
                  className={`${inputClass} resize-y`}
                />
              </div>

              {status.message && (
                <div
                  role={status.type === "error" ? "alert" : "status"}
                  aria-live="polite"
                  className={`rounded-xl border px-4 py-3.5 text-sm font-medium ${
                    status.type === "success"
                      ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                      : "border-red-200 bg-red-50 text-red-700"
                  }`}
                >
                  {status.message}
                </div>
              )}

              <div className="flex flex-col gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-600">
                  <span className="inline-flex items-center gap-1.5">
                    <FaShieldAlt className="text-[#0369A1]" />
                    <span>Direct Hostinger SMTP Delivery</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <FaCheckCircle className="text-emerald-600" />
                    <span>Confidential Inquiry</span>
                  </span>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#F26522] to-[#EA580C] px-7 py-3 text-sm font-semibold text-white shadow-[0_8px_22px_rgba(242,101,34,0.32)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(242,101,34,0.44)] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                >
                  <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
                  <FaPaperPlane className="text-xs" />
                </button>
              </div>
            </form>
          </div>
        </motion.div>
      </Container>
    </section>
  );
};

export default ContactForm;