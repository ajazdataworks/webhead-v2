import { motion } from "framer-motion";
import {
  FaRobot,
  FaShieldAlt,
  FaLayerGroup,
  FaHeadset,
} from "react-icons/fa";

const features = [
  {
    icon: FaRobot,
    title: "AI-First Innovation",
    description:
      "Leverage Artificial Intelligence, Machine Learning and Intelligent Automation to transform business operations and customer experiences.",
  },
  {
    icon: FaShieldAlt,
    title: "Enterprise Security",
    description:
      "Build secure, compliant and resilient digital platforms with modern cyber security practices and cloud-native architecture.",
  },
  {
    icon: FaLayerGroup,
    title: "Scalable Solutions",
    description:
      "Develop future-ready applications that scale effortlessly with growing business demands and emerging technologies.",
  },
  {
    icon: FaHeadset,
    title: "Long-Term Partnership",
    description:
      "From strategy and implementation to maintenance and optimization, we support your digital transformation journey.",
  },
];

const WhyIndustries = () => {
  return (
    <section className="relative overflow-hidden bg-slate-50 py-28">

      {/* Background Glow */}

      <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-blue-100/40 blur-[120px]" />

      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-[#C8A44D]/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-20 max-w-4xl text-center"
        >
          <span
            className="
              inline-flex
              rounded-full
              bg-blue-50
              px-5
              py-2
              text-sm
              font-bold
              uppercase
              tracking-[0.22em]
              text-blue-700
            "
          >
            WHY WEBHEAD
          </span>

          <h2
            className="
              mt-7
              text-4xl
              font-black
              leading-tight
              tracking-[-0.03em]
              text-slate-900
              md:text-5xl
            "
          >
            Why Leading Organizations
            <span className="block text-blue-700">
              Choose Webhead Technologies
            </span>
          </h2>

          <p
            className="
              mt-7
              text-lg
              leading-9
              text-slate-600
            "
          >
            We combine deep industry expertise with cutting-edge
            technologies to deliver secure, scalable and
            future-ready digital solutions.
          </p>
        </motion.div>

        {/* Features */}

        <div className="grid gap-8 md:grid-cols-2">

          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.1,
                  duration: 0.5,
                }}
                whileHover={{ y: -8 }}
                className="
                  group
                  rounded-[30px]
                  border
                  border-slate-200
                  bg-white
                  p-8
                  shadow-lg
                  transition-all
                  duration-500
                  hover:border-blue-300
                  hover:shadow-2xl
                "
              >

                <div
                  className="
                    flex
                    h-16
                    w-16
                    items-center
                    justify-center
                    rounded-2xl
                    bg-gradient-to-br
                    from-blue-50
                    to-blue-100
                    text-3xl
                    text-blue-700
                    transition-all
                    duration-300
                    group-hover:scale-110
                    group-hover:bg-blue-700
                    group-hover:text-white
                  "
                >
                  <Icon />
                </div>

                <h3
                  className="
                    mt-7
                    text-2xl
                    font-bold
                    text-slate-900
                  "
                >
                  {feature.title}
                </h3>

                <p
                  className="
                    mt-5
                    text-[17px]
                    leading-8
                    text-slate-600
                  "
                >
                  {feature.description}
                </p>

              </motion.div>
            );
          })}

        </div>

      </div>

    </section>
  );
};

export default WhyIndustries;