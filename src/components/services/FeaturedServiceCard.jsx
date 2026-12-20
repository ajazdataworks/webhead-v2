// src/components/services/FeaturedServiceCard.jsx

import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import BrainIllustration from "../../assets/illustrations/ai-brain.png";

const capabilities = [
  "Generative AI",
  "Predictive Analytics",
  "Workflow Automation",
];

const FeaturedServiceCard = ({ service }) => {
  const Icon = service?.icon;

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      whileHover={{ y: -3 }}
      className="group relative h-full"
    >
      <div
        className="
          relative
          flex
          h-full
          flex-col
          justify-between
          overflow-hidden
          rounded-2xl
          border
          border-white/10
          bg-gradient-to-br
          from-[#0D162B]
          via-[#102044]
          to-[#091122]
          p-5
          sm:p-6
          shadow-[0_18px_45px_rgba(0,0,0,0.3)]
          transition-all
          duration-300
          hover:border-sky-400/30
          hover:shadow-[0_20px_50px_rgba(37,99,235,0.18)]
        "
      >
        {/* Top Accent Hairline */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/50 to-transparent" />

        {/* Subtle Ambient Glow */}
        <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-blue-500/15 blur-[80px]" />

        {/* Right-Aligned AI Artwork */}
        <img
          src={BrainIllustration}
          alt=""
          aria-hidden="true"
          draggable={false}
          className="
            pointer-events-none
            absolute
            -right-4
            bottom-0
            w-40
            select-none
            object-contain
            opacity-20
            transition-all
            duration-500
            group-hover:scale-105
            group-hover:opacity-30
            sm:right-3
            sm:top-1/2
            sm:bottom-auto
            sm:-translate-y-1/2
            sm:w-48
            lg:w-52
          "
        />

        {/* Gradient Mask to Preserve Text Contrast */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0D162B] via-[#0D162B]/85 to-transparent" />

        {/* Main Content */}
        <div className="relative z-10 max-w-[460px]">
          <div className="flex items-center gap-2.5">
            {Icon && (
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-sky-400/25 bg-blue-500/15 text-base text-sky-300">
                <Icon />
              </div>
            )}

            <span
              className="
                inline-flex
                items-center
                gap-2
                rounded-full
                border
                border-sky-400/25
                bg-sky-400/10
                px-3
                py-1
                text-[10px]
                font-semibold
                uppercase
                tracking-[0.16em]
                text-sky-300
              "
            >
              <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
              Flagship Solution
            </span>
          </div>

          <h3 className="mt-3.5 text-xl font-bold leading-snug tracking-[-0.02em] text-white sm:text-2xl">
            {service?.title || "AI & Intelligent Automation"}
          </h3>

          <p className="mt-2.5 text-[13px] leading-6 text-slate-300 sm:text-sm">
            {service?.description ||
              "Build intelligent business solutions using Artificial Intelligence, Generative AI, Machine Learning, workflow automation, and decision support systems."}
          </p>

          {/* Compact Capability Tags */}
          <div className="mt-4 flex flex-wrap gap-2">
            {capabilities.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-slate-200"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Action Row */}
        <div className="relative z-10 mt-5 flex flex-wrap items-center gap-3 border-t border-white/10 pt-4">
          <Link
            to="/solutions"
            className="
              inline-flex
              items-center
              gap-2
              rounded-xl
              bg-blue-600
              px-4
              py-2
              text-xs
              font-semibold
              text-white
              shadow-[0_6px_18px_rgba(37,99,235,0.3)]
              transition-all
              duration-200
              hover:-translate-y-0.5
              hover:bg-blue-500
            "
          >
            Explore Solution
            <FaArrowRight className="text-[10px]" />
          </Link>

          <button
            type="button"
            onClick={() =>
              window.dispatchEvent(new Event("open-consultation"))
            }
            className="
              inline-flex
              items-center
              rounded-xl
              border
              border-white/15
              bg-white/[0.05]
              px-4
              py-2
              text-xs
              font-semibold
              text-slate-100
              backdrop-blur-md
              transition-all
              duration-200
              hover:-translate-y-0.5
              hover:border-sky-300/35
              hover:bg-white/[0.1]
            "
          >
            Request Consultation
          </button>
        </div>
      </div>
    </motion.article>
  );
};

export default FeaturedServiceCard;