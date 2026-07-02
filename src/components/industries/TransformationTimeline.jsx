import { motion } from "framer-motion";
import {
  FaSearch,
  FaLightbulb,
  FaPencilRuler,
  FaCode,
  FaRobot,
  FaRocket,
  FaChartLine,
} from "react-icons/fa";

const journey = [
  {
    icon: FaSearch,
    title: "Discover",
    description:
      "Understand business goals, challenges and opportunities.",
  },
  {
    icon: FaLightbulb,
    title: "Strategy",
    description:
      "Create a digital roadmap aligned with business objectives.",
  },
  {
    icon: FaPencilRuler,
    title: "Design",
    description:
      "Craft intuitive UI/UX and scalable solution architecture.",
  },
  {
    icon: FaCode,
    title: "Develop",
    description:
      "Build secure, scalable and high-performance applications.",
  },
  {
    icon: FaRobot,
    title: "AI Integration",
    description:
      "Embed AI, automation and intelligent decision-making.",
  },
  {
    icon: FaRocket,
    title: "Deploy",
    description:
      "Launch seamlessly with cloud-native infrastructure.",
  },
  {
    icon: FaChartLine,
    title: "Optimize",
    description:
      "Continuously improve through analytics and innovation.",
  },
];

const TransformationTimeline = () => {
  return (
    <section className="relative overflow-hidden bg-white py-28">

      {/* Background Glow */}

      <div className="absolute -top-20 left-0 h-96 w-96 rounded-full bg-blue-100/30 blur-[130px]" />
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-[#C8A44D]/10 blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-24 max-w-4xl text-center"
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
            DIGITAL TRANSFORMATION
          </span>

          <h2
            className="
              mt-7
              text-4xl
              md:text-5xl
              font-black
              tracking-[-0.03em]
              text-slate-900
            "
          >
            Our Transformation
            <span className="block text-blue-700">
              Journey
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
            From discovery to continuous optimization, our
            structured approach ensures successful digital
            transformation for every client.
          </p>

        </motion.div>

        {/* Timeline */}

        <div className="relative">

          {/* Center Line */}

          <div className="absolute left-0 right-0 top-10 hidden h-[3px] bg-gradient-to-r from-blue-700 via-[#C8A44D] to-blue-700 lg:block" />

          <div className="grid gap-8 lg:grid-cols-7">

            {journey.map((step, index) => {

              const Icon = step.icon;

              return (

                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.08,
                  }}
                  className="relative text-center"
                >

                  {/* Icon */}

                  <div
                    className="
                      relative
                      z-10
                      mx-auto
                      flex
                      h-20
                      w-20
                      items-center
                      justify-center
                      rounded-full
                      bg-gradient-to-br
                      from-blue-700
                      to-blue-900
                      text-3xl
                      text-white
                      shadow-[0_20px_50px_rgba(29,78,216,.25)]
                    "
                  >
                    <Icon />
                  </div>

                  <h3
                    className="
                      mt-8
                      text-xl
                      font-bold
                      text-slate-900
                    "
                  >
                    {step.title}
                  </h3>

                  <p
                    className="
                      mt-4
                      text-[15px]
                      leading-7
                      text-slate-600
                    "
                  >
                    {step.description}
                  </p>

                </motion.div>

              );

            })}

          </div>

        </div>

      </div>

    </section>
  );
};

export default TransformationTimeline;