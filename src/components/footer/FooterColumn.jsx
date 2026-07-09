import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaChevronRight } from "react-icons/fa";

const FooterColumn = ({
  title,
  links,
  isRoute = false,
}) => {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 30,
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
    >
      {/* Title */}

      <h3
        className="
          relative
          inline-block
          pb-4
          text-2xl
          font-bold
          text-white
        "
      >
        {title}

        <span
          className="
            absolute
            bottom-0
            left-0
            h-[3px]
            w-16
            rounded-full
            bg-gradient-to-r
            from-[#1D4ED8]
            to-[#C8A44D]
          "
        />
      </h3>

      {/* Links */}

      <ul className="mt-8 space-y-4">

        {links.map((item, index) => {

          // Route Links

          if (
            isRoute &&
            typeof item === "object"
          ) {
            return (
              <li key={item.name}>

                <Link
                  to={item.path}
                  className="
                    group
                    inline-flex
                    items-center
                    gap-3
                    text-slate-300
                    transition-all
                    duration-300
                    hover:text-white
                  "
                >

                  <FaChevronRight
                    className="
                      text-xs
                      text-[#C8A44D]
                      transition-transform
                      duration-300
                      group-hover:translate-x-1
                    "
                  />

                  {item.name}

                </Link>

              </li>
            );
          }

          // Text Items

          return (
            <li
              key={index}
              className="
                flex
                items-start
                gap-3
                text-slate-300
                leading-7
              "
            >

              <span
                className="
                  mt-[10px]
                  h-2
                  w-2
                  rounded-full
                  bg-[#C8A44D]
                "
              />

              <span className="transition hover:text-white">
                {item}
              </span>

            </li>
          );

        })}

      </ul>

    </motion.div>
  );
};

export default FooterColumn;