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
  { name: "About", path: "/about" },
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

const Footer = () => {
  return (
    <footer className="relative overflow-hidden bg-[#071B34] text-white">

      {/* Background */}

      <div className="absolute inset-0 bg-gradient-to-b from-[#071B34] via-[#081F3E] to-[#050F1F]" />

      <div className="absolute -top-40 -left-40 h-[420px] w-[420px] rounded-full bg-blue-600/15 blur-[150px]" />

      <div className="absolute -bottom-40 -right-40 h-[420px] w-[420px] rounded-full bg-[#C8A44D]/10 blur-[150px]" />

      <div className="relative mx-auto max-w-[1500px] px-6 pt-24 lg:px-10">

        {/* Top Section */}

        <div className="grid gap-16 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">

          {/* Company */}

          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .7 }}
          >

            <Link to="/">

              <img
                src={logo}
                alt="Webhead Technologies"
                className="h-20 w-auto"
              />

            </Link>

            <p className="mt-8 max-w-md leading-8 text-slate-300">

              Webhead Technologies delivers enterprise software,
              Artificial Intelligence solutions, research-driven
              innovation, cloud technologies and industry-focused
              professional training.

            </p>

            {/* Social */}

            <div className="mt-10 flex gap-4">

              {[
                <FaLinkedinIn />,
                <FaFacebookF />,
                <FaInstagram />,
                <FaYoutube />,
                <FaGithub />,
              ].map((icon, index) => (

                <motion.div
                  key={index}
                  whileHover={{
                    y: -5,
                    scale: 1.08,
                  }}
                  className="
                    flex
                    h-12
                    w-12
                    cursor-pointer
                    items-center
                    justify-center
                    rounded-xl
                    border
                    border-white/10
                    bg-white/5
                    text-lg
                    text-white
                    transition-all
                    duration-300
                    hover:border-[#C8A44D]
                    hover:text-[#C8A44D]
                  "
                >
                  {icon}
                </motion.div>

              ))}

            </div>

          </motion.div>

          {/* Quick Links */}

          <FooterColumn
            title="Quick Links"
            links={quickLinks}
            isRoute
          />

          {/* Services */}

          <FooterColumn
            title="Services"
            links={services}
          />

          {/* Contact */}

          <FooterColumn
            title="Contact"
            links={contact}
          />

        </div>

        {/* Newsletter */}

        <Newsletter />

        {/* Bottom */}

        <FooterBottom />

      </div>

    </footer>
  );
};

export default Footer;