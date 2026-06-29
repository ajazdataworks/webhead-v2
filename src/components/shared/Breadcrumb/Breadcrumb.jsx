import { Link } from "react-router-dom";
import { FaChevronRight, FaHome } from "react-icons/fa";

const Breadcrumb = ({
  items = [],
}) => {
  return (
    <nav
      aria-label="Breadcrumb"
      className="mt-8"
    >
      <ol
        className="
          flex
          flex-wrap
          items-center
          justify-center
          gap-2
          text-sm
        "
      >
        {/* Home */}

        <li>
          <Link
            to="/"
            className="
              inline-flex
              items-center
              gap-2
              font-medium
              text-slate-500
              transition-colors
              duration-300
              hover:text-blue-700
            "
          >
            <FaHome size={14} />

            Home
          </Link>
        </li>

        {items.map((item, index) => (
          <li
            key={item.label}
            className="
              inline-flex
              items-center
              gap-2
            "
          >
            <FaChevronRight
              className="
                text-xs
                text-slate-400
              "
            />

            {item.path ? (
              <Link
                to={item.path}
                className="
                  font-medium
                  text-slate-500
                  transition-colors
                  duration-300
                  hover:text-blue-700
                "
              >
                {item.label}
              </Link>
            ) : (
              <span
                className="
                  font-semibold
                  text-blue-700
                "
              >
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Breadcrumb;