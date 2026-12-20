import { Link } from "react-router-dom";
import { FaChevronRight } from "react-icons/fa";

const formatContactHref = (value) => {
  if (value.includes("@")) return `mailto:${value}`;
  const digits = value.replace(/[^\d+]/g, "");
  if (digits.length >= 8) return `tel:${digits}`;
  return null;
};

const FooterColumn = ({ title, links = [], isRoute = false }) => {
  return (
    <div>
      <h3 className="font-display flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#C81E2B]">
        <span className="h-3.5 w-1 rounded-full bg-[#C81E2B]" />
        {title}
      </h3>

      <ul className="mt-3.5 space-y-1.5">
        {links.map((item) => {
          const label = typeof item === "string" ? item : item.name;

          if (isRoute && typeof item === "object") {
            return (
              <li key={label}>
                <Link
                  to={item.path}
                  className="group inline-flex items-center gap-1.5 rounded-md py-0.5 text-[13px] font-medium text-slate-600 transition-colors hover:text-[#C81E2B]"
                >
                  <FaChevronRight className="text-[9px] text-sky-500 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[#F26522]" />
                  <span>{label}</span>
                </Link>
              </li>
            );
          }

          const href = formatContactHref(label);

          return (
            <li key={label}>
              {href ? (
                <a
                  href={href}
                  className="group inline-flex items-center gap-2 rounded-md py-0.5 text-[13px] font-medium text-slate-600 transition-colors hover:text-[#C81E2B]"
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F26522]" />
                  <span className="break-all">{label}</span>
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 py-0.5 text-[13px] font-medium text-slate-600">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500" />
                  <span>{label}</span>
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default FooterColumn;