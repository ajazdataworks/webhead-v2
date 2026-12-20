import { useState } from "react";
import { FaArrowRight } from "react-icons/fa";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState({ type: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;

    setStatus({ type: "", message: "" });
    setSubmitting(true);

    try {
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });

      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(result.message || "Unable to subscribe right now.");
      }

      setStatus({
        type: "success",
        message: "Subscribed! You will receive our latest updates.",
      });
      setEmail("");
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || "Something went wrong. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mt-8 rounded-2xl border border-sky-200/90 bg-white/95 p-5 shadow-[0_8px_24px_rgba(3,105,161,0.06)] sm:p-7">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
        <div className="max-w-xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-300/80 bg-[#DFF2FF] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0369A1]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F26522]" />
            Stay Updated
          </span>

          <h3 className="font-display mt-3 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            Subscribe To Our{" "}
            <span className="bg-gradient-to-r from-[#F26522] to-[#EA580C] bg-clip-text text-transparent">
              Newsletter
            </span>
          </h3>

          <p className="mt-1.5 text-sm leading-6 text-slate-600">
            Receive the latest updates on Artificial Intelligence, enterprise
            software, industry trends, research initiatives, and upcoming
            training programs.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex w-full flex-col gap-2.5 sm:flex-row lg:w-auto lg:min-w-[390px]"
        >
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address"
            aria-label="Email address for newsletter"
            className="h-11 flex-1 rounded-xl border border-slate-300 bg-[#F8FAFC] px-4 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-[#0369A1] focus:bg-white focus:ring-2 focus:ring-sky-100"
          />

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F26522] to-[#EA580C] px-5 text-sm font-semibold text-white shadow-sm transition hover:opacity-95 disabled:opacity-60"
          >
            {submitting ? "Subscribing..." : "Subscribe"}
            {!submitting && <FaArrowRight className="text-xs" />}
          </button>
        </form>
      </div>

      {status.message && (
        <p
          role={status.type === "error" ? "alert" : "status"}
          className={`mt-4 rounded-xl px-4 py-2.5 text-xs font-medium sm:text-sm ${
            status.type === "success"
              ? "border border-emerald-200 bg-emerald-50 text-emerald-800"
              : "border border-red-200 bg-red-50 text-red-800"
          }`}
        >
          {status.message}
        </p>
      )}
    </div>
  );
};

export default Newsletter;