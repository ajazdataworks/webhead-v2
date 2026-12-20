import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FaLinkedinIn,
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaGithub,
} from "react-icons/fa";

import logo from "../../assets/images/webhead-logo.png";

import FooterColumn from "./FooterColumn";
import Newsletter from "./Newsletter";
import FooterBottom from "./FooterBottom";

const quickLinks = [
  { name: "Home", path: "/" },
  { name: "Solutions", path: "/solutions" },
  { name: "Industries", path: "/industries" },
  { name: "Training", path: "/training" },
  { name: "Research", path: "/research" },
  { name: "Contact", path: "/contact" },
];

const services = [
  "AI Solutions",
  "Software Development",
  "Cloud Services",
  "Corporate Training",
  "Research & Innovation",
  "IT Consulting",
];

const contact = [
  "Hyderabad Office",
  "Srinagar Office",
  "+91 9103554208",
  "+974 5504 3779",
  "info@webhead.co.in",
];

const socialLinks = [
  { name: "LinkedIn", icon: FaLinkedinIn, href: "#linkedin" },
  { name: "Facebook", icon: FaFacebookF, href: "#facebook" },
  { name: "Instagram", icon: FaInstagram, href: "#instagram" },
  { name: "YouTube", icon: FaYoutube, href: "#youtube" },
  { name: "GitHub", icon: FaGithub, href: "#github" },
];

const Footer = () => {
  return (
    <footer className="relative overflow-hidden border-t border-sky-200/90 bg-gradient-to-b from-[#E8F2FC] via-[#EFF6FF] to-[#E1EEFA] text-slate-800">
      {/* Top Accent Bar */}
      <div className="h-[3px] w-full bg-gradient-to-r from-[#0369A1] via-[#38BDF8] to-[#F26522]" />

      {/* Subtle Ambient Glows */}
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-sky-300/35 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-blue-200/45 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 pt-12 sm:px-6 lg:px-8 lg:pt-14">
        {/* Top Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-[1.35fr_0.95fr_1.05fr_1.15fr]">
          {/* Brand Summary Card */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="rounded-2xl border border-sky-200/90 bg-white/95 p-5 shadow-[0_8px_24px_rgba(3,105,161,0.06)]"
          >
            <Link
              to="/"
              aria-label="Webhead Technologies Home"
              className="inline-flex items-center"
            >
              <img
                src={logo}
                alt="Webhead Technologies"
                className="h-10 w-auto select-none object-contain"
              />
            </Link>

            <p className="mt-3.5 text-[13px] leading-[1.6] text-slate-600">
              Enterprise software, Artificial Intelligence, cloud architecture,
              research-driven innovation, and industry-focused training.
            </p>

            <div className="mt-4 flex items-center gap-1.5">
              {socialLinks.map(({ name, icon: Icon, href }) => (
                <a
                  key={name}
                  href={href}
                  aria-label={name}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-sky-200/90 bg-[#F0F7FF] text-xs text-[#0369A1] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F26522] hover:bg-[#F26522] hover:text-white"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Compact Column Cards */}
          <div className="rounded-2xl border border-sky-200/90 bg-white/95 p-5 shadow-[0_8px_24px_rgba(3,105,161,0.06)]">
            <FooterColumn title="Quick Links" links={quickLinks} isRoute />
          </div>

          <div className="rounded-2xl border border-sky-200/90 bg-white/95 p-5 shadow-[0_8px_24px_rgba(3,105,161,0.06)]">
            <FooterColumn title="Services" links={services} />
          </div>

          <div className="rounded-2xl border border-sky-200/90 bg-white/95 p-5 shadow-[0_8px_24px_rgba(3,105,161,0.06)]">
            <FooterColumn title="Contact" links={contact} />
          </div>
        </div>

        {/* Newsletter */}
        <Newsletter />

        {/* Bottom Bar */}
        <FooterBottom />
      </div>
    </footer>
  );
};

export default Footer;