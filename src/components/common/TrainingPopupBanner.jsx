import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { HiOutlineX } from "react-icons/hi";
import {
  FaArrowRight,
  FaCalendarAlt,
  FaCheckCircle,
  FaChevronLeft,
  FaChevronRight,
  FaGraduationCap,
  FaLaptopHouse,
} from "react-icons/fa";
import {
  TRAINING_BANNER_CONFIG,
  trainingBanners,
} from "../../data/trainingBanners";

const TrainingPopupBanner = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const activeBanner = trainingBanners[activeIndex];
  const hasMultiple = trainingBanners.length > 1;

  // Auto-open once per browser session after delay
  useEffect(() => {
    if (!TRAINING_BANNER_CONFIG.enabled || trainingBanners.length === 0) return;

    const alreadySeen = sessionStorage.getItem(
      TRAINING_BANNER_CONFIG.sessionKey
    );
    if (alreadySeen) return;

    const timer = setTimeout(() => {
      setIsOpen(true);
      sessionStorage.setItem(TRAINING_BANNER_CONFIG.sessionKey, "1");
    }, TRAINING_BANNER_CONFIG.delayMs);

    return () => clearTimeout(timer);
  }, []);

  // Allow any button/navbar link to reopen the banner manually
  useEffect(() => {
    const handleOpen = () => {
      if (trainingBanners.length > 0) setIsOpen(true);
    };
    window.addEventListener("open-training-banner", handleOpen);
    return () => window.removeEventListener("open-training-banner", handleOpen);
  }, []);

  // Escape key & scroll lock
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const handleEnrollClick = () => {
    setIsOpen(false);
    // Slight delay so body scroll lock hands off cleanly to the Consultation modal
    setTimeout(() => {
      window.dispatchEvent(new Event("open-consultation"));
    }, 120);
  };

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? trainingBanners.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev === trainingBanners.length - 1 ? 0 : prev + 1
    );
  };

  if (!activeBanner) return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsOpen(false);
          }}
          className="fixed inset-0 z-[190] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="training-popup-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="relative w-full max-w-2xl overflow-hidden rounded-3xl border-2 border-slate-300/90 bg-white shadow-[0_24px_64px_rgba(15,23,42,0.28)]"
          >
            {/* Top Tri-Color Brand Bar */}
            <div
              aria-hidden="true"
              className="h-1.5 w-full bg-gradient-to-r from-[#0369A1] via-[#F26522] to-[#C81E2B]"
            />

            {/* Close Button */}
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close training announcement"
              className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-lg text-slate-600 shadow-sm transition hover:border-[#F26522] hover:text-[#F26522]"
            >
              <HiOutlineX />
            </button>

            {/* Optional Poster Image (Shown automatically if image path is provided) */}
            {activeBanner.image && (
              <div className="relative max-h-56 w-full overflow-hidden border-b border-slate-200 bg-slate-900">
                <img
                  src={activeBanner.image}
                  alt={activeBanner.imageAlt || activeBanner.title}
                  className="h-full w-full object-cover object-center"
                />
              </div>
            )}

            {/* Banner Content */}
            <div className="bg-gradient-to-br from-[#F4FAFF] via-white to-[#FFF7F2] p-6 sm:p-8">
              {/* Badges */}
              <div className="flex flex-wrap items-center gap-2 pr-8">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-300 bg-[#DFF2FF] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0369A1]">
                  <FaGraduationCap className="text-xs text-[#F26522]" />
                  {activeBanner.badge}
                </span>

                {activeBanner.tag && (
                  <span className="inline-flex rounded-full bg-[#C81E2B] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white">
                    {activeBanner.tag}
                  </span>
                )}
              </div>

              {/* Title & Subtitle */}
              <h2
                id="training-popup-title"
                className="font-display mt-3.5 text-2xl font-extrabold leading-snug tracking-[-0.02em] text-slate-900 sm:text-[28px]"
              >
                {activeBanner.title}
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                {activeBanner.subtitle}
              </p>

              {/* Schedule & Delivery Pills */}
              <div className="mt-4 flex flex-wrap gap-2.5 text-xs font-semibold text-slate-700">
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 shadow-2xs">
                  <FaCalendarAlt className="text-[#F26522]" />
                  {activeBanner.startDate}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 shadow-2xs">
                  <FaLaptopHouse className="text-[#0369A1]" />
                  {activeBanner.mode}
                </span>
              </div>

              {/* Highlights */}
              {activeBanner.highlights?.length > 0 && (
                <ul className="mt-4 space-y-2 rounded-2xl border border-slate-200/90 bg-white/90 p-4">
                  {activeBanner.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs font-medium text-slate-700 sm:text-sm"
                    >
                      <FaCheckCircle className="mt-0.5 shrink-0 text-emerald-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              {/* Action Buttons */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleEnrollClick}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F26522] to-[#EA580C] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(242,101,34,0.32)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_26px_rgba(242,101,34,0.42)]"
                >
                  {activeBanner.ctaText}
                  <FaArrowRight className="text-xs" />
                </button>

                {activeBanner.secondaryLink && (
                  <Link
                    to={activeBanner.secondaryLink}
                    onClick={() => setIsOpen(false)}
                    className="inline-flex items-center gap-2 rounded-full border-2 border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-[#0369A1] hover:text-[#0369A1]"
                  >
                    {activeBanner.secondaryText}
                  </Link>
                )}
              </div>

              {/* Multi-Banner Controls */}
              {hasMultiple && (
                <div className="mt-5 flex items-center justify-between border-t border-slate-200 pt-4">
                  <div className="flex items-center gap-1.5">
                    {trainingBanners.map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`View announcement ${idx + 1}`}
                        className={`h-2 rounded-full transition-all ${
                          idx === activeIndex
                            ? "w-6 bg-[#F26522]"
                            : "w-2 bg-slate-300 hover:bg-slate-400"
                        }`}
                      />
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous announcement"
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-xs text-slate-700 transition hover:border-[#0369A1] hover:text-[#0369A1]"
                    >
                      <FaChevronLeft />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next announcement"
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-xs text-slate-700 transition hover:border-[#0369A1] hover:text-[#0369A1]"
                    >
                      <FaChevronRight />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};

export default TrainingPopupBanner;