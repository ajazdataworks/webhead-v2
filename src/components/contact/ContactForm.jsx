
import { useState } from "react";
import { motion } from "framer-motion";
import { FaPaperPlane } from "react-icons/fa";

const inputClass =
  "w-full rounded-xl border border-slate-300 px-5 py-4 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100";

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
  console.log("CONTACT FORM SUBMIT HANDLER FIRED");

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
    <section className="relative bg-slate-50 py-24">
      <div className="mx-auto max-w-[900px] px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-[0_20px_60px_rgba(15,23,42,.08)] lg:p-12"
        >
          <div className="mb-10 text-center">
            <span className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-5 py-2 text-sm font-semibold uppercase tracking-[0.2em] text-blue-700">
              Send Message
            </span>

            <h2 className="mt-6 text-4xl font-black text-slate-900">
              Tell Us About Your Project
            </h2>

            <p className="mt-4 text-lg text-slate-600">
              Fill out the form below and our team will contact you within one
              business day.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Honeypot field for basic bot detection */}
            <div className="absolute -left-[10000px]" aria-hidden="true">
              <label htmlFor="contact-website">
                Leave this field empty
              </label>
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

            <div className="grid gap-6 md:grid-cols-2">
              <input
                name="fullName"
                type="text"
                autoComplete="name"
                placeholder="Full Name"
                aria-label="Full Name"
                required
                maxLength={100}
                value={formData.fullName}
                onChange={handleChange}
                className={inputClass}
              />

              <input
                name="email"
                type="email"
                autoComplete="email"
                placeholder="Email Address"
                aria-label="Email Address"
                required
                maxLength={254}
                value={formData.email}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <input
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder="Phone Number (Optional)"
                aria-label="Phone Number"
                maxLength={30}
                value={formData.phone}
                onChange={handleChange}
                className={inputClass}
              />

              <select
                name="service"
                aria-label="Select Service"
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

            <input
              name="company"
              type="text"
              autoComplete="organization"
              placeholder="Company / Organization (Optional)"
              aria-label="Company / Organization"
              maxLength={150}
              value={formData.company}
              onChange={handleChange}
              className={inputClass}
            />

            <textarea
              name="message"
              rows={6}
              placeholder="Tell us about your project..."
              aria-label="Project Message"
              required
              minLength={10}
              maxLength={5000}
              value={formData.message}
              onChange={handleChange}
              className={`${inputClass} resize-none`}
            />

            {status.message && (
              <div
                role={status.type === "error" ? "alert" : "status"}
                aria-live="polite"
                className={`rounded-xl border px-5 py-4 text-sm font-medium ${
                  status.type === "success"
                    ? "border-green-200 bg-green-50 text-green-800"
                    : "border-red-200 bg-red-50 text-red-700"
                }`}
              >
                {status.message}
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center gap-3 rounded-2xl bg-gradient-to-r from-[#003A99] to-[#0A4CC9] px-8 py-4 font-semibold text-white shadow-lg transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:scale-100"
            >
              {isSubmitting ? "Sending..." : "Send Message"}
              <FaPaperPlane />
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactForm;
