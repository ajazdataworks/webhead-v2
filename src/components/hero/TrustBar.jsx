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
      className="relative mt-10"
    >
      <div
        className="
          relative
          overflow-hidden
          rounded-[30px]
          border
          border-white/10
          bg-white/5
          backdrop-blur-2xl
          shadow-[0_30px_80px_rgba(0,0,0,.35)]
          px-8
          py-8
        "
      >
        {/* Blue Glow */}

        <div
          className="
            absolute
            -left-20
            -bottom-20
            h-44
            w-44
            rounded-full
            bg-blue-500/10
            blur-[110px]
          "
        />

        {/* Gold Glow */}

        <div
          className="
            absolute
            -right-16
            -top-16
            h-40
            w-40
            rounded-full
            bg-[#F4D06F]/10
            blur-[100px]
          "
        />

        {/* Top Divider */}

        <div
          className="
            absolute
            top-0
            left-0
            h-px
            w-full
            bg-gradient-to-r
            from-transparent
            via-[#F4D06F]
            to-transparent
          "
        />

        {/* Heading */}

        <div className="relative z-10 text-center">

          <p
            className="
              text-xs
              font-bold
              uppercase
              tracking-[0.35em]
              text-[#F4D06F]
            "
          >
            OUR CORE EXPERTISE
          </p>

          <h3
            className="
              mt-4
              text-2xl
              font-bold
              text-white
            "
          >
            Enterprise Capabilities
          </h3>

          <p
            className="
              mt-2
              text-sm
              text-blue-100/80
            "
          >
            Delivering enterprise technology, AI innovation and strategic
            transformation across industries.
          </p>

        </div>

        {/* Expertise */}

        <div
          className="
            relative
            z-10
            mt-10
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
                scale: 1.04,
              }}
              transition={{ duration: 0.25 }}
              className="
                flex
                items-center
                gap-3
                rounded-full
                border
                border-white/10
                bg-white/10
                backdrop-blur-xl
                px-6
                py-3
                transition-all
                duration-300
                hover:border-[#F4D06F]/40
                hover:bg-white/15
              "
            >
              <span
                className="
                  flex
                  h-10
                  w-10
                  items-center
                  justify-center
                  rounded-full
                  bg-gradient-to-br
                  from-[#1D4ED8]
                  to-[#2563EB]
                  text-lg
                  text-[#F4D06F]
                  shadow-lg
                "
              >
                {item.icon}
              </span>

              <span
                className="
                  text-sm
                  font-semibold
                  text-white
                "
              >
                {item.title}
              </span>

            </motion.div>
          ))}
        </div>

        {/* Bottom Divider */}

        <div
          className="
            absolute
            bottom-0
            left-0
            h-px
            w-full
            bg-gradient-to-r
            from-transparent
            via-[#F4D06F]
            to-transparent
          "
        />

      </div>
    </motion.div>
  );
};

export default TrustBar;