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

const toneMap = [
  {
    icon: "border-sky-300 bg-[#DFF2FF] text-[#0369A1] group-hover:border-[#0369A1] group-hover:bg-[#0369A1] group-hover:text-white",
    bar: "from-[#0369A1] via-sky-500 to-blue-600",
    dot: "bg-[#0369A1]",
  },
  {
    icon: "border-orange-300 bg-orange-50 text-[#F26522] group-hover:border-[#F26522] group-hover:bg-[#F26522] group-hover:text-white",
    bar: "from-[#F26522] via-[#EA580C] to-[#C81E2B]",
    dot: "bg-[#F26522]",
  },
  {
    icon: "border-rose-300 bg-rose-50 text-[#C81E2B] group-hover:border-[#C81E2B] group-hover:bg-[#C81E2B] group-hover:text-white",
    bar: "from-[#C81E2B] via-rose-500 to-[#F26522]",
    dot: "bg-[#C81E2B]",
  },
];

const technologies = [
  { icon: FaReact, title: "React", subtitle: "Modern Frontend", layer: "UI" },
  { icon: FaNodeJs, title: "Node.js", subtitle: "Backend APIs", layer: "API" },
  { icon: FaPython, title: "Python", subtitle: "AI & Automation", layer: "AI" },
  { icon: FaJava, title: "Java", subtitle: "Enterprise Apps", layer: "Core" },
  { icon: SiTensorflow, title: "TensorFlow", subtitle: "Machine Learning", layer: "AI" },
  { icon: FaAws, title: "AWS", subtitle: "Cloud Platform", layer: "Cloud" },
  { icon: SiGooglecloud, title: "Google Cloud", subtitle: "Cloud Services", layer: "Cloud" },
  { icon: FaMicrosoft, title: "Azure", subtitle: "Enterprise Cloud", layer: "Cloud" },
  { icon: FaDocker, title: "Docker", subtitle: "Containers", layer: "DevOps" },
  { icon: SiKubernetes, title: "Kubernetes", subtitle: "Orchestration", layer: "DevOps" },
  { icon: SiFirebase, title: "Firebase", subtitle: "Realtime Backend", layer: "BaaS" },
  { icon: SiPostgresql, title: "PostgreSQL", subtitle: "Relational DB", layer: "Data" },
  { icon: SiMongodb, title: "MongoDB", subtitle: "NoSQL DB", layer: "Data" },
  { icon: FaGitAlt, title: "Git", subtitle: "Version Control", layer: "SCM" },
];

const TechnologyStack = () => {
  return (
    <section className="relative overflow-hidden border-t border-slate-200/90 bg-gradient-to-b from-[#EEF2F7] via-[#F8FAFC] to-[#E6F0FA] py-10 lg:py-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-sky-200/45 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-orange-200/40 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="mx-auto mb-7 max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-300/80 bg-[#DFF2FF] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0369A1]">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#F26522]"
            />
            Technology Expertise
          </span>

          <h2 className="font-display mt-3 text-3xl font-extrabold leading-[1.14] tracking-[-0.025em] text-slate-900 sm:text-4xl">
            Modern Technologies{" "}
            <span className="bg-gradient-to-r from-[#F26522] via-[#EA580C] to-[#C81E2B] bg-clip-text text-transparent">
              Powering Digital Transformation
            </span>
          </h2>

          <p className="mt-2.5 text-sm leading-6 text-slate-600 sm:text-[15px]">
            We build enterprise-grade digital products using globally trusted
            technologies, cloud platforms, AI frameworks, and scalable
            development ecosystems.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 lg:gap-3.5">
          {technologies.map((tech, index) => {
            const Icon = tech.icon;
            const tone = toneMap[index % toneMap.length];
            const isFeatured = index === 0 || index === 2;

            return (
              <motion.article
                key={tech.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  delay: index * 0.02,
                  duration: 0.28,
                  ease: "easeOut",
                }}
                whileHover={{ y: -3 }}
                className={`group flex h-full flex-col overflow-hidden rounded-2xl border-2 bg-white shadow-[0_6px_18px_rgba(15,23,42,0.06)] transition-all duration-200 hover:shadow-[0_12px_26px_rgba(15,23,42,0.11)] ${
                  isFeatured
                    ? "border-[#C81E2B]/65"
                    : "border-slate-300 hover:border-[#0369A1]"
                }`}
              >
                <div className={`h-1.5 w-full bg-gradient-to-r ${tone.bar}`} />

                <div className="flex flex-1 flex-col items-center px-3 pt-4 pb-3 text-center">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl border text-xl transition-colors duration-200 ${tone.icon}`}
                  >
                    <Icon />
                  </div>

                  <h3
                    title={tech.title}
                    className="font-display mt-3 line-clamp-1 text-sm font-bold text-slate-900"
                  >
                    {tech.title}
                  </h3>

                  <p className="mt-1 line-clamp-1 text-[11px] font-medium text-slate-500">
                    {tech.subtitle}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-slate-200 bg-[#F8FAFC] px-3 py-1.5">
                  <span
                    className={`rounded px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.1em] ${
                      isFeatured
                        ? "bg-[#C81E2B] text-white"
                        : "border border-slate-200 bg-white text-slate-600"
                    }`}
                  >
                    {tech.layer}
                  </span>

                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 rounded-full ${tone.dot}`}
                  />
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TechnologyStack;