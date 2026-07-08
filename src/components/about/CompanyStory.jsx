import { motion } from "framer-motion";
import {
  FaLightbulb,
  FaRocket,
  FaUsers,
  FaGlobe,
} from "react-icons/fa";

const milestones = [
  {
    icon: <FaLightbulb />,
    title: "Vision",
    description:
      "Founded with a vision to bridge technology, research and industry through innovative digital solutions.",
  },
  {
    icon: <FaRocket />,
    title: "Innovation",
    description:
      "Expanding from software development into Artificial Intelligence, enterprise platforms and research-driven innovation.",
  },
  {
    icon: <FaUsers />,
    title: "People",
    description:
      "Building a multidisciplinary ecosystem of engineers, researchers, educators and technology consultants.",
  },
  {
    icon: <FaGlobe />,
    title: "Future",
    description:
      "Creating globally scalable technologies that empower businesses, institutions and governments.",
  },
];

const CompanyStory = () => {
  return (
    <section className="relative overflow-hidden bg-white py-28">

      {/* Background */}

      <div className="absolute inset-0 bg-gradient-to-b from-white via-slate-50 to-white" />

      <div className="absolute -left-20 top-10 h-80 w-80 rounded-full bg-blue-200/20 blur-[120px]" />

      <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-[#C8A44D]/10 blur-[120px]" />

      <div className="relative mx-auto max-w-[1450px] px-6 lg:px-10">

        <div className="grid items-center gap-20 lg:grid-cols-2">

          {/* Left */}

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .7 }}
          >

            <span
              className="
                inline-flex
                rounded-full
                border
                border-blue-200
                bg-blue-50
                px-5
                py-2
                text-sm
                font-semibold
                uppercase
                tracking-[0.22em]
                text-blue-700
              "
            >
              Our Story
            </span>

            <h2
              className="
                mt-6
                text-5xl
                font-black
                tracking-[-0.03em]
                text-slate-900
              "
            >
              Transforming Ideas Into
              <span className="block text-blue-700">
                Intelligent Solutions
              </span>
            </h2>

            <p
              className="
                mt-8
                text-lg
                leading-9
                text-slate-600
              "
            >
              Webhead Technologies was established with one purpose—
              to build intelligent digital solutions that solve
              meaningful business and societal challenges.
            </p>

            <p
              className="
                mt-6
                text-lg
                leading-9
                text-slate-600
              "
            >
              Today, we combine Artificial Intelligence, enterprise
              software, research, workforce development and innovation
              to help organizations accelerate digital transformation
              with confidence.
            </p>

          </motion.div>

          {/* Right */}

          <div className="grid gap-7">

            {milestones.map((item, index) => (

              <motion.div
                key={item.title}
                initial={{
                  opacity: 0,
                  x: 40,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  duration: .55,
                  delay: index * .08,
                }}
                whileHover={{
                  y: -6,
                }}
                className="
                  group
                  rounded-[28px]
                  border
                  border-slate-200
                  bg-white
                  p-7
                  shadow-[0_18px_45px_rgba(15,23,42,.06)]
                  transition-all
                  duration-300
                  hover:border-blue-300
                  hover:shadow-[0_30px_70px_rgba(29,78,216,.12)]
                "
              >

                <div className="flex items-start gap-5">

                  <div
                    className="
                      flex
                      h-16
                      w-16
                      items-center
                      justify-center
                      rounded-2xl
                      bg-gradient-to-br
                      from-blue-600
                      to-blue-800
                      text-3xl
                      text-white
                      transition-transform
                      duration-300
                      group-hover:scale-110
                    "
                  >
                    {item.icon}
                  </div>

                  <div>

                    <h3 className="text-2xl font-bold text-slate-900">
                      {item.title}
                    </h3>

                    <p
                      className="
                        mt-3
                        leading-8
                        text-slate-600
                      "
                    >
                      {item.description}
                    </p>

                  </div>

                </div>

              </motion.div>

            ))}

          </div>

        </div>

      </div>

    </section>
  );
};

export default CompanyStory;