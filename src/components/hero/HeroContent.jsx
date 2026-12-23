import { motion } from "framer-motion";
import { FaArrowRight, FaCheckCircle } from "react-icons/fa";

const HeroContent = () => {
  const scrollToServices = () => {
    const el = document.getElementById("services");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className="max-w-xl"
    >
      {/* Eyebrow Badge */}
      <div className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-[#DFF2FF]/70 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0369A1]">
        <span className="h-2 w-2 rounded-full bg-[#F26522]" />
        AI • Cloud • Research • Patents &amp; IP • Conferences
      </div>

      {/* Main Heading */}
      <h1 className="font-display mt-5 text-3xl font-extrabold leading-[1.12] tracking-[-0.03em] text-slate-900 sm:text-4xl lg:text-[46px]">
        Empowering Organizations Through{" "}
        <span className="bg-gradient-to-r from-[#F26522] to-[#EA580C] bg-clip-text text-transparent">
          Technology, Talent &amp; Innovation
        </span>
      </h1>

      {/* Subtitle */}
      <p className="mt-4 text-[15px] leading-7 text-slate-600 sm:text-base">
        Helping enterprises, universities, and institutions across India and the
        GCC transform through Artificial Intelligence, Enterprise Software,
        Cloud Computing, Cybersecurity, Workforce Solutions, Applied Research,{" "}
        <strong className="font-semibold text-slate-800">
          Patent &amp; Copyright Writing/Support
        </strong>
        , and{" "}
        <strong className="font-semibold text-slate-800">
          Conferences, Workshops, Seminars &amp; Webinars
        </strong>
        .
      </p>

      {/* Action Buttons */}
      <div className="mt-7 flex flex-wrap items-center gap-3.5">
        <button
          type="button"
          onClick={() => window.dispatchEvent(new Event("open-consultation"))}
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F26522] to-[#EA580C] px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_22px_rgba(242,101,34,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(242,101,34,0.45)]"
        >
          Schedule Consultation
          <FaArrowRight className="text-xs" />
        </button>

        <button
          type="button"
          onClick={scrollToServices}
          className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0369A1] hover:text-[#0369A1]"
        >
          Explore Solutions
          <FaArrowRight className="text-xs" />
        </button>
      </div>

      {/* Quick Trust Highlights */}
      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-600">
        <span className="inline-flex items-center gap-1.5">
          <FaCheckCircle className="text-[#F26522]" />
          250+ Enterprise Clients
        </span>
        <span className="inline-flex items-center gap-1.5">
          <FaCheckCircle className="text-[#0369A1]" />
          India &amp; GCC Delivery
        </span>
        <span className="inline-flex items-center gap-1.5">
          <FaCheckCircle className="text-emerald-600" />
          10K+ Professionals Trained
        </span>
        <span className="inline-flex items-center gap-1.5">
          <FaCheckCircle className="text-purple-600" />
          Patent &amp; Copyright Writing/Support
        </span>
        <span className="inline-flex items-center gap-1.5">
          <FaCheckCircle className="text-teal-600" />
          Conferences, Workshops, Seminars &amp; Webinars
        </span>
      </div>
    </motion.div>
  );
};

export default HeroContent;