import { useEffect, useRef, useState } from "react";
import {
  FaChevronDown,
  FaEnvelope,
  FaPhoneAlt,
  FaWhatsapp,
} from "react-icons/fa";

const DESKS = [
  {
    label: "Enterprise AI & GCC",
    subtitle: "Solutions, Cloud & Advisory",
    displayNumber: "+91 91035 54208",
    rawNumber: "919103554208",
    message:
      "Hello Webhead Technologies, I would like to discuss an Enterprise AI / GCC inquiry.",
  },
  {
    label: "Training & Research",
    subtitle: "Certifications, Publications & MoUs",
    displayNumber: "+91 78899 09308",
    rawNumber: "917889909308",
    message:
      "Hello Webhead Technologies, I would like to connect regarding Training, Research, or Partnerships.",
  },
];

const NavbarContactMenu = () => {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div
      ref={menuRef}
      className="relative hidden lg:block"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      {/* Executive Trigger Button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label="Open WhatsApp and Direct Contact Desk"
        className={`inline-flex items-center gap-2.5 rounded-full border px-4 py-2 text-xs font-semibold tracking-wide transition-all duration-200 ${
          open
            ? "border-[#0B1730]/25 bg-[#0B1730] text-white shadow-[0_10px_24px_rgba(11,23,48,0.18)]"
            : "border-slate-200/90 bg-white/95 text-[#0B1730] shadow-xs hover:border-slate-300 hover:bg-slate-50"
        }`}
      >
        <span className="relative flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/15 text-[#16A34A]">
          <FaWhatsapp className="text-[13px]" />
          <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full border border-white bg-emerald-500" />
        </span>

        <span>Direct Desk</span>

        <FaChevronDown
          className={`text-[10px] opacity-70 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Invisible pt-2 hover bridge prevents flicker between trigger and card */}
      <div
        role="menu"
        className={`absolute right-0 top-full z-50 w-80 pt-2.5 transition-all duration-200 ${
          open
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-1.5 opacity-0"
        }`}
      >
        <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_24px_54px_rgba(11,23,48,0.16)]">
          {/* Card Header */}
          <div className="flex items-center justify-between border-b border-slate-100 bg-gradient-to-r from-[#0B1730] to-[#13294B] px-4 py-3 text-white">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-sky-200">
                Webhead Direct Desk
              </p>
              <p className="text-[11px] text-slate-300">
                Serving India, GCC &amp; International
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Online
            </span>
          </div>

          {/* Department Rows */}
          <div className="divide-y divide-slate-100 p-2">
            {DESKS.map((desk) => {
              const waUrl = `https://wa.me/${desk.rawNumber}?text=${encodeURIComponent(
                desk.message
              )}`;
              return (
                <div
                  key={desk.rawNumber}
                  className="flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 transition hover:bg-slate-50"
                >
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-1 items-center gap-3"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-[#16A34A] ring-1 ring-emerald-200/70 transition group-hover:bg-[#25D366] group-hover:text-white group-hover:ring-[#25D366]">
                      <FaWhatsapp className="text-lg" />
                    </span>
                    <div className="leading-snug">
                      <span className="block text-xs font-bold text-[#0B1730]">
                        {desk.label}
                      </span>
                      <span className="block text-[11px] text-slate-500">
                        {desk.subtitle}
                      </span>
                      <span className="mt-0.5 block font-mono text-[11px] font-semibold text-slate-700">
                        {desk.displayNumber}
                      </span>
                    </div>
                  </a>

                  {/* Subtle secondary direct-call icon */}
                  <a
                    href={`tel:+${desk.rawNumber}`}
                    title={`Call ${desk.displayNumber}`}
                    aria-label={`Call ${desk.label}`}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:border-[#0B1730] hover:bg-[#0B1730] hover:text-white"
                  >
                    <FaPhoneAlt className="text-[11px]" />
                  </a>
                </div>
              );
            })}
          </div>

          {/* Card Footer: Official Email */}
          <div className="border-t border-slate-100 bg-[#FAF8F5] px-4 py-2.5">
            <a
              href="mailto:enquiry@webhead.co.in"
              className="flex items-center justify-between text-xs font-semibold text-slate-600 transition hover:text-[#F26522]"
            >
              <span className="inline-flex items-center gap-2">
                <FaEnvelope className="text-[11px] text-[#0369A1]" />
                enquiry@webhead.co.in
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#0369A1]">
                Email →
              </span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NavbarContactMenu;