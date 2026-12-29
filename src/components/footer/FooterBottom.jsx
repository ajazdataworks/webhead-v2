import { Link } from "react-router-dom";
import VisitorCounter from "../common/VisitorCounter";

const FooterBottom = () => {
  const year = new Date().getFullYear();

  return (
    <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-sky-200/90 py-5 text-center text-xs text-slate-600 sm:flex-row sm:text-left">
      <p>
        &copy; {year}{" "}
        <span className="font-semibold text-slate-900">
          Webhead Technologies
        </span>
        . All rights reserved.
      </p>

      <VisitorCounter />

      <div className="flex flex-wrap items-center justify-center gap-5 font-medium">
        <Link to="/privacy-policy" className="transition hover:text-[#0369A1]">
          Privacy Policy
        </Link>
        <Link to="/terms" className="transition hover:text-[#0369A1]">
          Terms of Service
        </Link>
        <Link to="/contact" className="transition hover:text-[#0369A1]">
          Contact
        </Link>
      </div>
    </div>
  );
};

export default FooterBottom;