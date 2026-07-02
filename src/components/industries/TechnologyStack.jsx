import { motion } from "framer-motion";
import {
  FaReact,
  FaNodeJs,
  FaPython,
  FaJava,
  FaDocker,
  FaAws,
  FaMicrosoft,
  FaGitAlt,
} from "react-icons/fa";

import {
  SiTensorflow,
  SiKubernetes,
  SiMongodb,
  SiPostgresql,
  SiFirebase,
  SiGooglecloud,
} from "react-icons/si";

const technologies = [
  {
    icon: FaReact,
    title: "React",
    subtitle: "Modern Frontend",
  },
  {
    icon: FaNodeJs,
    title: "Node.js",
    subtitle: "Backend APIs",
  },
  {
    icon: FaPython,
    title: "Python",
    subtitle: "AI & Automation",
  },
  {
    icon: FaJava,
    title: "Java",
    subtitle: "Enterprise Apps",
  },
  {
    icon: SiTensorflow,
    title: "TensorFlow",
    subtitle: "Machine Learning",
  },
  {
    icon: FaAws,
    title: "AWS",
    subtitle: "Cloud Platform",
  },
  {
    icon: SiGooglecloud,
    title: "Google Cloud",
    subtitle: "Cloud Services",
  },
  {
    icon: FaMicrosoft,
    title: "Azure",
    subtitle: "Enterprise Cloud",
  },
  {
    icon: FaDocker,
    title: "Docker",
    subtitle: "Containers",
  },
  {
    icon: SiKubernetes,
    title: "Kubernetes",
    subtitle: "Orchestration",
  },
  {
    icon: SiFirebase,
    title: "Firebase",
    subtitle: "Realtime Backend",
  },
  {
    icon: SiPostgresql,
    title: "PostgreSQL",
    subtitle: "Relational Database",
  },
  {
    icon: SiMongodb,
    title: "MongoDB",
    subtitle: "NoSQL Database",
  },
  {
    icon: FaGitAlt,
    title: "Git",
    subtitle: "Version Control",
  },
];

const TechnologyStack = () => {
  return (
    <section className="relative overflow-hidden bg-slate-50 py-28">

      {/* Background */}

      <div className="absolute -left-24 top-0 h-96 w-96 rounded-full bg-blue-100/30 blur-[130px]" />

      <div className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-[#C8A44D]/10 blur-[130px]" />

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
            TECHNOLOGY EXPERTISE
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
            Modern Technologies
            <span className="block text-blue-700">
              Powering Digital Transformation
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
            We build enterprise-grade digital products using
            globally trusted technologies, cloud platforms,
            AI frameworks and scalable development ecosystems.
          </p>

        </motion.div>

        {/* Technology Grid */}

        <div
          className="
            grid
            gap-6
            sm:grid-cols-2
            md:grid-cols-3
            lg:grid-cols-4
            xl:grid-cols-5
          "
        >

          {technologies.map((tech, index) => {

            const Icon = tech.icon;

            return (

              <motion.div
                key={tech.title}
                initial={{
                  opacity: 0,
                  y: 25,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  delay: index * 0.05,
                  duration: 0.45,
                }}
                whileHover={{
                  y: -8,
                  scale: 1.03,
                }}
                className="
                  group
                  relative
                  overflow-hidden
                  rounded-[26px]
                  border
                  border-slate-200
                  bg-white
                  p-6
                  shadow-[0_18px_45px_rgba(15,23,42,.08)]
                  transition-all
                  duration-500
                  hover:border-blue-300
                  hover:shadow-[0_30px_70px_rgba(37,99,235,.14)]
                "
              >

                {/* Accent */}

                <div
                  className="
                    absolute
                    top-0
                    left-6
                    h-1
                    w-14
                    rounded-full
                    bg-gradient-to-r
                    from-[#1D4ED8]
                    to-[#C8A44D]
                  "
                />

                {/* Icon */}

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
                    shadow-lg
                    transition-all
                    duration-300
                    group-hover:scale-110
                    group-hover:-rotate-6
                    group-hover:bg-blue-700
                    group-hover:text-white
                  "
                >
                  <Icon />
                </div>

                <h3
                  className="
                    mt-6
                    text-xl
                    font-bold
                    text-slate-900
                  "
                >
                  {tech.title}
                </h3>

                <p
                  className="
                    mt-2
                    text-sm
                    text-slate-500
                  "
                >
                  {tech.subtitle}
                </p>

              </motion.div>

            );

          })}

        </div>

      </div>

    </section>
  );
};

export default TechnologyStack;