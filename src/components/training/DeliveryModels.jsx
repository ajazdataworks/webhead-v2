import { motion } from "framer-motion";
import {
  FaLaptop,
  FaBuilding,
  FaUsers,
  FaGlobe,
} from "react-icons/fa";

const models = [
  {
    icon: <FaLaptop />,
    title: "Live Online",
    description:
      "Interactive instructor-led virtual classrooms with real-time collaboration and hands-on labs.",
    features: [
      "Live Sessions",
      "Recorded Classes",
      "Hands-on Labs",
      "Mentor Support",
    ],
  },
  {
    icon: <FaBuilding />,
    title: "Classroom Training",
    description:
      "Immersive in-person learning with modern labs, practical workshops and collaborative projects.",
    features: [
      "Smart Classrooms",
      "Lab Access",
      "Group Projects",
      "Face-to-Face Mentoring",
    ],
  },
  {
    icon: <FaGlobe />,
    title: "Hybrid Learning",
    description:
      "Combine online flexibility with classroom engagement for maximum learning efficiency.",
    features: [
      "Flexible Schedule",
      "Remote Learning",
      "Campus Workshops",
      "Project Reviews",
    ],
  },
  {
    icon: <FaUsers />,
    title: "Corporate Training",
    description:
      "Customized workforce development programs aligned with organizational objectives and technologies.",
    features: [
      "Custom Curriculum",
      "Leadership Programs",
      "Enterprise Workshops",
      "Skill Assessment",
    ],
  },
];

const DeliveryModels = () => {
  return (
    <section className="relative overflow-hidden bg-white py-28">

      {/* Background */}

      <div className="absolute inset-0 bg-gradient-to-b from-white via-blue-50/40 to-white" />

      <div className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-blue-300/20 blur-[120px]" />

      <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-[#C8A44D]/10 blur-[120px]" />

      <div className="relative mx-auto max-w-[1450px] px-6 lg:px-10">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .7 }}
          className="mx-auto max-w-4xl text-center"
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
              tracking-[0.25em]
              text-blue-700
            "
          >
            Delivery Models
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
            Learn
            <span className="block text-blue-700">
              Anytime, Anywhere
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Flexible learning experiences designed for students,
            professionals and enterprises with multiple delivery
            models tailored to every learning need.
          </p>

        </motion.div>

        {/* Cards */}

        <div className="mt-20 grid gap-8 lg:grid-cols-2 xl:grid-cols-4">

          {models.map((model, index) => (

            <motion.div
              key={model.title}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: .55,
                delay: index * .08,
              }}
              whileHover={{
                y: -10,
              }}
              className="group"
            >

              <div
                className="
                  relative
                  flex
                  h-full
                  flex-col
                  overflow-hidden
                  rounded-[30px]
                  border
                  border-white/70
                  bg-white/90
                  p-8
                  shadow-[0_20px_55px_rgba(15,23,42,.08)]
                  backdrop-blur-xl
                  transition-all
                  duration-300
                  hover:border-blue-300
                  hover:shadow-[0_35px_75px_rgba(29,78,216,.18)]
                "
              >

                {/* Accent */}

                <div
                  className="
                    absolute
                    left-8
                    top-0
                    h-1
                    w-16
                    rounded-full
                    bg-gradient-to-r
                    from-[#1D4ED8]
                    to-[#C8A44D]
                    transition-all
                    duration-300
                    group-hover:w-28
                  "
                />

                {/* Icon */}

                <div
                  className="
                    mb-8
                    flex
                    h-16
                    w-16
                    items-center
                    justify-center
                    rounded-2xl
                    bg-gradient-to-br
                    from-blue-50
                    via-white
                    to-blue-100
                    text-3xl
                    text-blue-700
                    shadow-lg
                    transition-all
                    duration-300
                    group-hover:scale-110
                    group-hover:bg-blue-700
                    group-hover:text-white
                  "
                >
                  {model.icon}
                </div>

                <h3 className="text-2xl font-bold text-slate-900">
                  {model.title}
                </h3>

                <p className="mt-5 flex-grow text-[16px] leading-7 text-slate-600">
                  {model.description}
                </p>

                {/* Features */}

                <div className="mt-8 space-y-3">

                  {model.features.map((feature) => (

                    <div
                      key={feature}
                      className="flex items-center gap-3"
                    >

                      <div className="h-2.5 w-2.5 rounded-full bg-blue-700" />

                      <span className="text-sm font-medium text-slate-700">
                        {feature}
                      </span>

                    </div>

                  ))}

                </div>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default DeliveryModels;