import { useState } from "react";
import { motion } from "framer-motion";
import { FaQuoteLeft, FaStar } from "react-icons/fa";

const TestimonialCard = ({ testimonial, index = 0 }) => {
  const isFeatured = Boolean(testimonial.featured);
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.4, delay: index * 0.05, ease: "easeOut" }}
      whileHover={{ y: -3 }}
      className="group h-full"
    >
      <div
        className={`
          relative
          flex
          h-full
          flex-col
          justify-between
          overflow-hidden
          rounded-2xl
          border
          p-5
          transition-all
          duration-300
          ${
            isFeatured
              ? "border-sky-500/35 bg-gradient-to-b from-[#13203B] to-[#0E172A] shadow-[0_14px_34px_rgba(14,165,233,0.12)]"
              : "border-slate-800/90 bg-[#0F172A] shadow-[0_10px_28px_rgba(0,0,0,0.28)] hover:border-sky-500/35 hover:bg-[#131E36]"
          }
        `}
      >
        {/* Subtle Top Accent Line on Featured Card */}
        {isFeatured && (
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-sky-400 to-transparent" />
        )}

        {/* Top Bar: Quote Icon + Stars / Featured Pill */}
        <div>
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-sky-400/20 bg-sky-500/10 text-xs text-sky-300">
                <FaQuoteLeft />
              </div>

              {isFeatured && (
                <span className="rounded-full border border-sky-400/30 bg-sky-400/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-sky-300">
                  Featured
                </span>
              )}
            </div>

            <div className="flex items-center gap-0.5 text-amber-400">
              {Array.from({ length: 5 }).map((_, i) => (
                <FaStar key={i} className="text-[11px]" />
              ))}
            </div>
          </div>

          {/* Quote Copy */}
          <p className="mt-3.5 text-[13px] leading-6 text-slate-300">
            &ldquo;{testimonial.testimonial}&rdquo;
          </p>
        </div>

        {/* Author Row */}
        <div className="mt-4 flex items-center gap-3 border-t border-slate-800 pt-3.5">
          <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-slate-700 bg-slate-800 ring-2 ring-sky-500/20">
            {!imageLoaded && (
              <div
                aria-hidden="true"
                className="absolute inset-0 animate-pulse bg-slate-700/70"
              />
            )}
            <img
              src={testimonial.image}
              alt={testimonial.name}
              width={44}
              height={44}
              decoding="async"
              fetchPriority={isFeatured || index < 3 ? "high" : "auto"}
              onLoad={() => setImageLoaded(true)}
              onError={() => setImageLoaded(true)}
              className={`
                h-full
                w-full
                rounded-full
                object-cover
                object-top
                transition-opacity
                duration-300
                ${imageLoaded ? "opacity-100" : "opacity-0"}
              `}
            />
          </div>

          <div className="min-w-0">
            <h3 className="truncate text-sm font-semibold text-white">
              {testimonial.name}
            </h3>
            <p className="truncate text-xs font-medium text-sky-300">
              {testimonial.designation}
            </p>
            <p className="truncate text-[11px] text-slate-400">
              {testimonial.organization}
            </p>
          </div>
        </div>
      </div>
    </motion.article>
  );
};

export default TestimonialCard;