
import { motion } from "framer-motion";
import { useState } from "react";
import { FaArrowRight } from "react-icons/fa";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState({ type: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    setIsSubmitting(true);
    setStatus({ type: "", message: "" });

    try {
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          result.message || "Subscription failed. Please try again."
        );
      }

      setStatus({
        type: "success",
        message: "Thank you! Your newsletter subscription request was received.",
      });
      setEmail("");
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || "Unable to subscribe right now. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="mt-24 overflow-hidden rounded-[36px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl lg:p-12"
    >
      <div className="flex flex-col items-center justify-between gap-10 lg:flex-row">
        <div className="max-w-xl">
          <span className="inline-flex rounded-full border border-blue-400/30 bg-blue-500/10 px-5 py-2 text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">
            Stay Updated
          </span>

          <h2 className="mt-6 text-3xl font-black text-white lg:text-5xl">
            Subscribe To Our
            <span className="block text-[#C8A44D]">Newsletter</span>
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-300">
            Receive the latest updates on Artificial Intelligence,
            enterprise software, industry trends, research initiatives
            and upcoming training programs.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex w-full max-w-xl flex-col gap-4 sm:flex-row"
        >
          <input
            type="email"
            name="email"
            autoComplete="email"
            required
            maxLength={254}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setStatus({ type: "", message: "" });
            }}
            placeholder="Enter your email address"
            aria-label="Email address for newsletter"
            className="min-w-0 flex-1 rounded-2xl border border-white/10 bg-white/10 px-6 py-4 text-white placeholder:text-slate-400 outline-none transition-all duration-300 focus:border-blue-400"
          />

          <motion.button
            whileHover={{ scale: isSubmitting ? 1 : 1.04 }}
            whileTap={{ scale: isSubmitting ? 1 : 0.97 }}
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-[#003A99] to-[#0A4CC9] px-8 py-4 font-semibold text-white shadow-xl transition-all duration-300 hover:shadow-[0_20px_45px_rgba(29,78,216,.35)] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "Subscribing..." : "Subscribe"}
            <FaArrowRight />
          </motion.button>
        </form>
      </div>

      {status.message && (
        <p
          role={status.type === "error" ? "alert" : "status"}
          aria-live="polite"
          className={`mt-5 rounded-xl px-4 py-3 text-sm ${
            status.type === "success"
              ? "border border-green-400/30 bg-green-500/10 text-green-300"
              : "border border-red-400/30 bg-red-500/10 text-red-300"
          }`}
        >
          {status.message}
        </p>
      )}
    </motion.section>
  );
};

export default Newsletter;
