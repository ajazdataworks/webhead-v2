import { motion } from "framer-motion";
import {
  FaBrain,
  FaCloud,
  FaShieldAlt,
  FaLaptopCode,
  FaGraduationCap,
  FaFlask,
  FaFileSignature,
  FaChalkboardTeacher,
} from "react-icons/fa";
import Container from "../common/Container";
import HeroContent from "./HeroContent";
import HeroStats from "./HeroStats";
import TrustBar from "./TrustBar";

const hubItems = [
  {
    icon: FaBrain,
    title: "AI & Automation",
    subtitle: "Intelligent Workflows",
    card: "border-orange-200/90 bg-orange-50/55 hover:border-[#F26522]/60",
    accent: "text-[#F26522] bg-white border-orange-200",
  },
  {
    icon: FaCloud,
    title: "Cloud & DevOps",
    subtitle: "Scalable Infrastructure",
    card: "border-sky-200/90 bg-sky-50/55 hover:border-[#0369A1]/60",
    accent: "text-[#0369A1] bg-white border-sky-200",
  },
  {
    icon: FaShieldAlt,
    title: "Cyber Security",
    subtitle: "Enterprise Protection",
    card: "border-rose-200/90 bg-rose-50/55 hover:border-[#C81E2B]/60",
    accent: "text-[#C81E2B] bg-white border-rose-200",
  },
  {
    icon: FaLaptopCode,
    title: "Enterprise Software",
    subtitle: "Digital Platforms",
    card: "border-indigo-200/90 bg-indigo-50/55 hover:border-indigo-500/60",
    accent: "text-indigo-600 bg-white border-indigo-200",
  },
  {
    icon: FaGraduationCap,
    title: "Education & Talent",
    subtitle: "Industry Readiness",
    card: "border-emerald-200/90 bg-emerald-50/55 hover:border-emerald-500/60",
    accent: "text-emerald-600 bg-white border-emerald-200",
  },
  {
    icon: FaFlask,
    title: "Applied Research",
    subtitle: "Innovation & R&D",
    card: "border-amber-200/90 bg-amber-50/55 hover:border-amber-500/60",
    accent: "text-amber-600 bg-white border-amber-200",
  },
  {
    icon: FaFileSignature,
    title: "Patent & Copyright",
    subtitle: "IP Writing & Filing Support",
    card: "border-purple-200/90 bg-purple-50/55 hover:border-purple-500/60",
    accent: "text-purple-600 bg-white border-purple-200",
  },
  {
    icon: FaChalkboardTeacher,
    title: "Conferences & Events",
    subtitle: "Workshops, Seminars & Webinars",
    card: "border-teal-200/90 bg-teal-50/55 hover:border-teal-500/60",
    accent: "text-teal-600 bg-white border-teal-200",
  },
];

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#EFE9E1] via-[#F5F0EA] to-[#E5DBD0] pt-[118px] pb-10 sm:pt-[124px] lg:pt-[128px] lg:pb-12">
      {/* Subtle Milky-Cocoa Ambient Accents (No Pink/Blue Cast) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#D9CBB9]/45 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-[#C9B9A6]/35 blur-3xl"
      />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <HeroContent />
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="lg:col-span-6"
          >
            <div className="relative rounded-3xl border border-[#C9B9A6]/90 bg-white p-5 shadow-[0_16px_40px_rgba(74,50,34,0.08)] ring-1 ring-inset ring-white sm:p-6">
              <div className="absolute right-6 top-0 rounded-b-lg bg-[#C81E2B] px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white shadow-sm">
                Enterprise Hub
              </div>

              <div className="mb-4">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#0369A1]">
                  Webhead Technology Ecosystem
                </p>
                <h2 className="font-display mt-1 text-lg font-bold text-slate-900">
                  End-to-End Digital Transformation
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {hubItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className={`group flex items-center gap-3 rounded-2xl border p-3 transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:shadow-md ${item.card}`}
                    >
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border text-base shadow-xs ${item.accent}`}
                      >
                        <Icon />
                      </div>

                      <div className="min-w-0">
                        <p className="font-display truncate text-sm font-bold text-slate-900">
                          {item.title}
                        </p>
                        <p className="truncate text-xs text-slate-600">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>

        <HeroStats />
        <TrustBar />
      </Container>
    </section>
  );
};

export default Hero;