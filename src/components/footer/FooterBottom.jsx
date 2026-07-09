import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const FooterBottom = () => {
  const year = new Date().getFullYear();

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
      }}
      transition={{
        duration: 0.6,
      }}
      className="
        mt-20
        border-t
        border-white/10
        py-8
      "
    >
      <div
        className="
          flex
          flex-col
          items-center
          justify-between
          gap-6
          text-center
          lg:flex-row
        "
      >
        {/* Copyright */}

        <p
          className="
            text-sm
            leading-7
            text-slate-400
          "
        >
          © {year}{" "}
          <span className="font-semibold text-white">
            Webhead Technologies
          </span>
          . All Rights Reserved.
        </p>

        {/* Footer Links */}

        <div
          className="
            flex
            flex-wrap
            items-center
            justify-center
            gap-6
            text-sm
          "
        >
          <Link
            to="/privacy-policy"
            className="
              text-slate-400
              transition
              duration-300
              hover:text-[#C8A44D]
            "
          >
            Privacy Policy
          </Link>

          <Link
            to="/terms"
            className="
              text-slate-400
              transition
              duration-300
              hover:text-[#C8A44D]
            "
          >
            Terms & Conditions
          </Link>

          <Link
            to="/cookies"
            className="
              text-slate-400
              transition
              duration-300
              hover:text-[#C8A44D]
            "
          >
            Cookie Policy
          </Link>
        </div>

        {/* Developer Credit */}

        <p
          className="
            text-sm
            text-slate-400
          "
        >
          Designed & Developed by{" "}
          <span
            className="
              font-semibold
              text-[#C8A44D]
            "
          >
            Webhead Technologies
          </span>
        </p>
      </div>
    </motion.div>
  );
};

export default FooterBottom;