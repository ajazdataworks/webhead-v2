import { motion } from "framer-motion";
import {
  FaBrain,
  FaCloud,
  FaShieldAlt,
  FaGraduationCap,
  FaChartLine,
} from "react-icons/fa";

const expertise = [
  {
    icon: <FaBrain />,
    title: "Artificial Intelligence",
  },
  {
    icon: <FaCloud />,
    title: "Cloud Computing",
  },
  {
    icon: <FaShieldAlt />,
    title: "Cyber Security",
  },
  {
    icon: <FaGraduationCap />,
    title: "Professional Education",
  },
  {
    icon: <FaChartLine />,
    title: "Business Consulting",
  },
];

const TrustBar = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="mt-8"
    >
      <div
        className="
          rounded-3xl
          border
          border-slate-200
          bg-white
          px-8
          py-7
          shadow-[0_12px_40px_rgba(15,23,42,0.06)]
        "
      >
        <div className="text-center">
          <p
            className="
              text-xs
              font-bold
              uppercase
              tracking-[0.35em]
              text-slate-500
            "
          >
            OUR CORE EXPERTISE
          </p>
        </div>

        <div
          className="
            mt-8
            flex
            flex-wrap
            justify-center
            gap-5
          "
        >
          {expertise.map((item) => (
            <motion.div
              key={item.title}
              whileHover={{
                y: -5,
                scale: 1.05,
              }}
              transition={{ duration: 0.25 }}
              className="
                flex
                items-center
                gap-3
                rounded-full
                border
                border-slate-200
                bg-slate-50
                px-6
                py-3
              "
            >
              <span
                className="
                  text-lg
                  text-blue-700
                "
              >
                {item.icon}
              </span>

              <span
                className="
                  text-sm
                  font-semibold
                  text-slate-700
                "
              >
                {item.title}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default TrustBar;