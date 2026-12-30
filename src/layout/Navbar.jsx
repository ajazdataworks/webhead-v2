import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { Link, NavLink, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";
import { FaArrowRight, FaPhoneAlt } from "react-icons/fa";
import logo from "../assets/images/webhead-logo.png";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Solutions", path: "/solutions" },
  { name: "Industries", path: "/industries" },
  { name: "Training", path: "/training" },
  { name: "Research", path: "/research" },
  { name: "Contact", path: "/contact" },
];

const Navbar = () => {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [consultationStatus, setConsultationStatus] = useState({
    type: "",
    message: "",
  });
  const [consultationSubmitting, setConsultationSubmitting] = useState(false);

  const openConsultationModal = () => {
    setMobileOpen(false);
    setConsultationStatus({ type: "", message: "" });
    setConsultationOpen(true);
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onOpenConsultation = () => openConsultationModal();
    window.addEventListener("open-consultation", onOpenConsultation);
    return () =>
      window.removeEventListener("open-consultation", onOpenConsultation);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setConsultationOpen(false);
        setMobileOpen(false);
      }
    };

    if (consultationOpen || mobileOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [consultationOpen, mobileOpen]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[100] bg-[#E5DBD0]/95 backdrop-blur-sm">
        {/* Top Milky-Cocoa Announcement Strip */}
        <div className="border-b border-[#C9B9A6] bg-[#E5DBD0] px-4 py-1 text-center text-xs font-semibold text-[#4A3222]">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-6 gap-y-1">
            <span>Enterprise AI &amp; Cloud Solutions</span>
            <span className="hidden text-[#B89B82] sm:inline">|</span>
            <button
              type="button"
              onClick={openConsultationModal}
              className="text-[#7C3F19] underline decoration-[#B89B82] underline-offset-2 transition hover:text-[#F26522]"
            >
              Book Free Enterprise Consultation
            </button>
            <span className="hidden text-[#B89B82] md:inline">|</span>
            <span className="hidden md:inline">Serving India &amp; GCC</span>
          </div>
        </div>

        {/* Floating Warm Cream Header Bar */}
        <div className="mx-auto max-w-6xl px-4 pt-1 pb-1 sm:px-6 lg:px-8">
          <div
            className={`flex h-[76px] items-center justify-between rounded-2xl border px-4 transition-all duration-300 sm:px-6 ${
              scrolled
                ? "border-[#E0CCB8] bg-[#FFFDFB]/95 shadow-[0_12px_32px_rgba(92,58,33,0.10)] backdrop-blur-xl"
                : "border-[#E6D5C3] bg-[#FFFDFB]/95 shadow-[0_6px_20px_rgba(92,58,33,0.06)] backdrop-blur-md"
            }`}
          >
            {/* Brand Logo */}
            <Link
              to="/"
              aria-label="Webhead Technologies Home"
              className="group flex shrink-0 items-center gap-3"
            >
              <img
                src={logo}
                alt="Webhead Technologies"
                className="h-14 w-auto select-none object-contain transition-transform duration-200 group-hover:scale-105 sm:h-[60px]"
              />
              <div className="leading-tight">
                <span className="font-display block text-base font-extrabold tracking-tight text-slate-900 sm:text-lg">
                  Webhead
                </span>
                <span className="block text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#F26522]">
                  Technologies
                </span>
              </div>
            </Link>

            {/* Desktop Links */}
            <nav
              aria-label="Primary Navigation"
              className="hidden items-center gap-1 lg:flex"
            >
              {navLinks.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <NavLink
                    key={item.name}
                    to={item.path}
                    className={`rounded-lg px-3 py-2 text-[13.5px] font-semibold transition-colors ${
                      isActive
                        ? "bg-orange-50 text-[#F26522]"
                        : "text-slate-700 hover:bg-[#FAF3EB] hover:text-slate-950"
                    }`}
                  >
                    {item.name}
                  </NavLink>
                );
              })}
            </nav>

            {/* Right: Stacked Phone Numbers + Vibrant Orange Pill CTA */}
            <div className="hidden items-center gap-4 lg:flex">
              <div className="flex flex-col items-end gap-0.5 leading-tight">
                <a
                  href="tel:+919103554208"
                  className="inline-flex items-center gap-1.5 whitespace-nowrap text-[11.5px] font-semibold text-slate-700 underline decoration-[#D4BBA3] underline-offset-2 transition hover:text-[#F26522]"
                >
                  <FaPhoneAlt className="text-[10px] text-[#F26522]" />
                  +91 91035 54208
                </a>
                <a
                  href="tel:+917889909308"
                  className="inline-flex items-center gap-1.5 whitespace-nowrap text-[11.5px] font-semibold text-slate-700 underline decoration-[#D4BBA3] underline-offset-2 transition hover:text-[#F26522]"
                >
                  <FaPhoneAlt className="text-[10px] text-[#F26522]" />
                  +91 78899 09308
                </a>
              </div>

              <button
                type="button"
                onClick={openConsultationModal}
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-[#F26522] to-[#EA580C] px-5 py-2.5 text-[13px] font-semibold text-white shadow-[0_6px_18px_rgba(242,101,34,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(242,101,34,0.45)]"
              >
                Consult Now
                <FaArrowRight className="text-[11px]" />
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E0CCB8] bg-[#FFFDFB] text-xl text-slate-800 hover:border-[#F26522] hover:text-[#F26522] lg:hidden"
            >
              {mobileOpen ? <HiOutlineX /> : <HiOutlineMenu />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-[130] bg-slate-900/50 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="fixed right-0 top-0 z-[140] flex h-dvh w-[310px] max-w-[88vw] flex-col bg-[#FFFDFB] shadow-2xl lg:hidden"
            >
              <div className="flex items-center justify-between border-b border-[#E0CCB8] px-5 py-4">
                <img
                  src={logo}
                  alt="Webhead Technologies"
                  className="h-9 w-auto object-contain"
                />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="rounded-lg p-1.5 text-xl text-slate-600 hover:bg-[#FAF3EB]"
                >
                  <HiOutlineX />
                </button>
              </div>

              <nav className="flex flex-col gap-1 px-4 py-5">
                {navLinks.map((item) => {
                  const isActive = location.pathname === item.path;
                  return (
                    <NavLink
                      key={item.name}
                      to={item.path}
                      onClick={() => setMobileOpen(false)}
                      className={`rounded-xl px-4 py-3 text-sm font-semibold transition ${
                        isActive
                          ? "bg-orange-50 text-[#F26522]"
                          : "text-slate-700 hover:bg-[#FAF3EB]"
                      }`}
                    >
                      {item.name}
                    </NavLink>
                  );
                })}
              </nav>

              <div className="mt-auto space-y-3 border-t border-[#E0CCB8] p-5">
                <div className="flex flex-col gap-1.5">
                  <a
                    href="tel:+919103554208"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 transition hover:text-[#F26522]"
                  >
                    <FaPhoneAlt className="text-[11px] text-[#F26522]" />
                    +91 91035 54208
                  </a>
                  <a
                    href="tel:+917889909308"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 transition hover:text-[#F26522]"
                  >
                    <FaPhoneAlt className="text-[11px] text-[#F26522]" />
                    +91 78899 09308
                  </a>
                </div>

                <button
                  type="button"
                  onClick={openConsultationModal}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#F26522] to-[#EA580C] py-3 text-sm font-semibold text-white shadow-md"
                >
                  Schedule Consultation
                  <FaArrowRight className="text-xs" />
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Consultation Modal Portal */}
      {consultationOpen &&
        createPortal(
          <div
            className="fixed inset-0 z-[200] flex items-start justify-center overflow-y-auto bg-slate-950/60 p-3 backdrop-blur-sm sm:items-center sm:p-5"
            onClick={(e) => {
              if (e.target === e.currentTarget) setConsultationOpen(false);
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className="relative my-auto max-h-[calc(100dvh-24px)] w-full max-w-lg overflow-y-auto rounded-2xl border border-[#E0CCB8] bg-white p-6 shadow-2xl"
              role="dialog"
              aria-modal="true"
              aria-labelledby="consultation-title"
            >
              <button
                type="button"
                onClick={() => setConsultationOpen(false)}
                className="absolute right-4 top-4 rounded-lg p-1.5 text-xl text-slate-500 hover:bg-[#FAF3EB]"
                aria-label="Close consultation form"
              >
                <HiOutlineX />
              </button>

              <span className="inline-flex rounded-full bg-orange-50 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#F26522]">
                Let&apos;s Talk
              </span>

              <h2
                id="consultation-title"
                className="font-display mt-3 text-2xl font-bold text-slate-900"
              >
                Schedule a Consultation
              </h2>

              <p className="mt-1 text-sm text-slate-600">
                Tell us about your requirements and our team will respond within
                one business day.
              </p>

              <form
                className="mt-5 space-y-4"
                onSubmit={async (e) => {
                  e.preventDefault();
                  const form = e.currentTarget;
                  const formData = new FormData(form);
                  setConsultationStatus({ type: "", message: "" });
                  setConsultationSubmitting(true);

                  try {
                    const response = await fetch("/api/consultation", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify(
                        Object.fromEntries(formData.entries())
                      ),
                    });
                    const result = await response.json().catch(() => ({}));
                    if (!response.ok) {
                      throw new Error(
                        result.message || "Unable to send your request."
                      );
                    }
                    setConsultationStatus({
                      type: "success",
                      message:
                        "Thank you! Your consultation request has been sent.",
                    });
                    form.reset();
                  } catch (error) {
                    setConsultationStatus({
                      type: "error",
                      message:
                        error.message ||
                        "Something went wrong. Please try again.",
                    });
                  } finally {
                    setConsultationSubmitting(false);
                  }
                }}
              >
                {/* Honeypot field for bot filtering */}
                <div className="absolute -left-[10000px]" aria-hidden="true">
                  <label htmlFor="consultation-website">
                    Leave this field empty
                  </label>
                  <input
                    id="consultation-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                <div>
                  <label
                    htmlFor="consultation-name"
                    className="mb-1 block text-xs font-semibold text-slate-700"
                  >
                    Full name *
                  </label>
                  <input
                    id="consultation-name"
                    name="name"
                    type="text"
                    required
                    maxLength={100}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#F26522] focus:ring-2 focus:ring-orange-100"
                    placeholder="Your name"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="consultation-email"
                      className="mb-1 block text-xs font-semibold text-slate-700"
                    >
                      Email address *
                    </label>
                    <input
                      id="consultation-email"
                      name="email"
                      type="email"
                      required
                      maxLength={254}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#F26522] focus:ring-2 focus:ring-orange-100"
                      placeholder="you@company.com"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="consultation-phone"
                      className="mb-1 block text-xs font-semibold text-slate-700"
                    >
                      Phone (optional)
                    </label>
                    <input
                      id="consultation-phone"
                      name="phone"
                      type="tel"
                      maxLength={30}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#F26522] focus:ring-2 focus:ring-orange-100"
                      placeholder="+91 ..."
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="consultation-service"
                    className="mb-1 block text-xs font-semibold text-slate-700"
                  >
                    Service required *
                  </label>
                  <select
                    id="consultation-service"
                    name="service"
                    required
                    defaultValue=""
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#F26522] focus:ring-2 focus:ring-orange-100"
                  >
                    <option value="" disabled>
                      Select a service
                    </option>
                    <option value="AI and Machine Learning">
                      AI and Machine Learning
                    </option>
                    <option value="Enterprise Software">
                      Enterprise Software
                    </option>
                    <option value="Web Development">Web Development</option>
                    <option value="Training Programs">Training Programs</option>
                    <option value="Research Collaboration">
                      Research Collaboration
                    </option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="consultation-message"
                    className="mb-1 block text-xs font-semibold text-slate-700"
                  >
                    Project details *
                  </label>
                  <textarea
                    id="consultation-message"
                    name="message"
                    rows={4}
                    required
                    minLength={10}
                    maxLength={3000}
                    className="w-full resize-y rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#F26522] focus:ring-2 focus:ring-orange-100"
                    placeholder="Briefly describe your requirements (at least 10 characters)..."
                  />
                </div>

                {consultationStatus.message && (
                  <p
                    role={
                      consultationStatus.type === "error" ? "alert" : "status"
                    }
                    className={`rounded-xl px-4 py-3 text-sm ${
                      consultationStatus.type === "success"
                        ? "border border-green-200 bg-green-50 text-green-800"
                        : "border border-red-200 bg-red-50 text-red-800"
                    }`}
                  >
                    {consultationStatus.message}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={consultationSubmitting}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#F26522] to-[#EA580C] px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:opacity-95 disabled:opacity-60"
                >
                  {consultationSubmitting
                    ? "Sending Request..."
                    : "Request Consultation"}
                  {!consultationSubmitting && <FaArrowRight className="text-xs" />}
                </button>
              </form>
            </motion.div>
          </div>,
          document.body
        )}
    </>
  );
};

export default Navbar;