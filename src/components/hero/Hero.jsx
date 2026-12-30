import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaArrowRight,
  FaBrain,
  FaCalendarCheck,
  FaCheckCircle,
  FaCloud,
  FaFileSignature,
  FaFlask,
  FaGraduationCap,
  FaRocket,
  FaStar,
} from "react-icons/fa";
import Container from "../common/Container";
import HeroStats from "./HeroStats";
import TrustBar from "./TrustBar";

const HERO_TRACKS = [
  {
    id: "research",
    tabLabel: "AI Research",
    icon: FaFlask,
    eyebrow: "PhD • Master's • IEEE / Scopus / SCI",
    headlineStart: "Publish High-Impact",
    headlineAccent: "AI Research — Faster",
    pillGradient: "from-[#F26522] to-[#EA580C]",
    accentText: "text-[#F26522]",
    softBg: "bg-orange-50 border-orange-200/90 text-[#C2410C]",
    ringGlow: "from-[#F26522]/30 via-amber-400/20 to-[#0369A1]/25",
    ctaLabel: "Plan My Research Roadmap",
    route: "/research",
    routeLabel: "Explore Research Tracks",
    quickWins: [
      "PyTorch & Ablation Pipelines",
      "IEEE / SCI / Scopus Prep",
      "LULC, Agri-AI & Medical AI",
    ],
    liveCard: {
      badge: "Research Desk • Active",
      title: "IEEE & SCI/SCIE Pipeline",
      metric: "96%",
      metricLabel: "Reproducible Code & Paper Readiness",
      progress: 96,
      subTag: "India & GCC Scholars",
    },
  },
  {
    id: "enterprise",
    tabLabel: "Enterprise AI",
    icon: FaBrain,
    eyebrow: "Custom LLMs • RAG • Cloud & Security",
    headlineStart: "Ship Production AI &",
    headlineAccent: "Cloud Systems at Scale",
    pillGradient: "from-[#0369A1] to-[#0284C7]",
    accentText: "text-[#0369A1]",
    softBg: "bg-sky-50 border-sky-200/90 text-[#0369A1]",
    ringGlow: "from-[#0369A1]/30 via-cyan-400/20 to-[#F26522]/25",
    ctaLabel: "Book Architecture Call",
    route: "/solutions",
    routeLabel: "View Enterprise Solutions",
    quickWins: [
      "Private LLMs & RAG Agents",
      "Scalable ERP / CRM Platforms",
      "AWS, Azure & Zero-Trust",
    ],
    liveCard: {
      badge: "Engineering • Live",
      title: "Enterprise AI & Cloud Delivery",
      metric: "250+",
      metricLabel: "Enterprise & Institutional Clients",
      progress: 92,
      subTag: "99.9% Production Uptime",
    },
  },
  {
    id: "academy",
    tabLabel: "Academy",
    icon: FaGraduationCap,
    eyebrow: "Live Labs • Corporate Cohorts • FDPs",
    headlineStart: "Build Career-Ready",
    headlineAccent: "AI & Cloud Talent Live",
    pillGradient: "from-emerald-600 to-teal-600",
    accentText: "text-emerald-700",
    softBg: "bg-emerald-50 border-emerald-200/90 text-emerald-800",
    ringGlow: "from-emerald-500/25 via-teal-400/20 to-[#0369A1]/25",
    ctaLabel: "Request Cohort Syllabus",
    route: "/training",
    routeLabel: "Browse Academy Programs",
    quickWins: [
      "GenAI, ML & Data Science",
      "Cloud DevOps & Cyber Labs",
      "Corporate & Faculty FDPs",
    ],
    liveCard: {
      badge: "Webhead Academy • Enrolling",
      title: "Hands-On Live Tech Cohorts",
      metric: "10K+",
      metricLabel: "Professionals & Scholars Trained",
      progress: 94,
      subTag: "4.9★ Learner Rating",
    },
  },
  {
    id: "ip-events",
    tabLabel: "Patents & Events",
    icon: FaFileSignature,
    eyebrow: "IP Drafting • Conferences • Webinars",
    headlineStart: "Protect Patents & Host",
    headlineAccent: "Standout Global Events",
    pillGradient: "from-violet-600 to-indigo-600",
    accentText: "text-violet-700",
    softBg: "bg-violet-50 border-violet-200/90 text-violet-800",
    ringGlow: "from-violet-500/25 via-indigo-400/20 to-[#F26522]/25",
    ctaLabel: "Start Patent / Event Brief",
    route: "/contact",
    routeLabel: "Connect With IP Desk",
    quickWins: [
      "Patent & Copyright Writing",
      "International Conferences",
      "Workshops, Seminars & FDPs",
    ],
    liveCard: {
      badge: "IP & Events • Verified",
      title: "Patent Filing & University Events",
      metric: "100%",
      metricLabel: "End-to-End Technical & Event Support",
      progress: 98,
      subTag: "Universities & Innovators",
    },
  },
];

const IMPACT_BARS = [42, 58, 52, 74, 68, 88, 96];

const Hero = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const activeTrack = HERO_TRACKS[activeIndex];

  // Auto-cycle smoothly across the 4 interactive tracks unless the visitor hovers/clicks
  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_TRACKS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const handleOpenConsultation = () => {
    window.dispatchEvent(new Event("open-consultation"));
  };

  const handleSelectTrack = (index) => {
    setActiveIndex(index);
    setIsPaused(true);
  };

  return (
    <section
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative overflow-hidden bg-gradient-to-br from-[#EFE9E1] via-[#F5F0EA] to-[#E5DBD0] pt-[118px] pb-10 sm:pt-[124px] lg:pt-[128px] lg:pb-12"
    >
      {/* Subtle Milky-Cocoa Ambient Accents (No Pink Cast) */}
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
          {/* LEFT COLUMN: Vibrant Interactive Command Studio */}
          <div className="lg:col-span-6">
            {/* Live Interactive Status Bar */}
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#C9B9A6] bg-white/90 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0B1730] shadow-xs backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span>Interactive Hub • India &amp; GCC</span>
              <span className="hidden text-slate-300 sm:inline">|</span>
              <span className="hidden text-[#0369A1] sm:inline">
                Pick Your Goal
              </span>
            </div>

            {/* Interactive 4-Track Switcher Pills */}
            <div
              role="tablist"
              aria-label="Webhead Capabilities"
              className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4"
            >
              {HERO_TRACKS.map((track, idx) => {
                const Icon = track.icon;
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={track.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleSelectTrack(idx)}
                    className={`group relative overflow-hidden rounded-xl border px-3 py-2.5 text-left transition-all duration-200 ${
                      isSelected
                        ? `border-transparent bg-gradient-to-r ${track.pillGradient} text-white shadow-[0_10px_22px_rgba(11,23,48,0.16)]`
                        : "border-[#D4C6B6] bg-white/90 text-slate-700 hover:-translate-y-0.5 hover:border-[#F26522] hover:bg-white"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <Icon
                        className={`shrink-0 text-xs ${
                          isSelected
                            ? "text-white"
                            : "text-[#0369A1] group-hover:text-[#F26522]"
                        }`}
                      />
                      <span className="truncate text-[11.5px] font-bold">
                        {track.tabLabel}
                      </span>
                    </div>

                    {isSelected && !isPaused && (
                      <motion.span
                        key={`progress-${track.id}-${activeIndex}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 6, ease: "linear" }}
                        style={{ transformOrigin: "left" }}
                        className="absolute inset-x-0 bottom-0 h-[3px] bg-white/60"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Dynamic Interactive Stage Card */}
            <div className="mt-4 overflow-hidden rounded-3xl border border-[#C9B9A6]/90 bg-white/95 p-5 shadow-[0_18px_45px_rgba(74,50,34,0.09)] backdrop-blur-md sm:p-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTrack.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                >
                  {/* Track Eyebrow */}
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.12em] ${activeTrack.softBg}`}
                  >
                    <FaRocket className="text-[10px]" />
                    {activeTrack.eyebrow}
                  </span>

                  {/* Dynamic Punchy 2-Line Display Headline */}
                  <h1 className="font-display mt-3.5 text-3xl font-extrabold leading-[1.12] tracking-[-0.03em] text-[#0B1730] sm:text-4xl lg:text-[40px]">
                    {activeTrack.headlineStart}{" "}
                    <span
                      className={`block bg-gradient-to-r ${activeTrack.pillGradient} bg-clip-text text-transparent`}
                    >
                      {activeTrack.headlineAccent}
                    </span>
                  </h1>

                  {/* Interactive Quick-Action Capability Chips */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {activeTrack.quickWins.map((win) => (
                      <button
                        key={win}
                        type="button"
                        onClick={handleOpenConsultation}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-[#FAF7F3] px-3 py-1.5 text-xs font-semibold text-slate-800 transition hover:-translate-y-0.5 hover:border-[#F26522] hover:bg-orange-50/70 hover:text-[#F26522]"
                      >
                        <FaCheckCircle
                          className={`text-[11px] ${activeTrack.accentText}`}
                        />
                        <span>{win}</span>
                      </button>
                    ))}
                  </div>

                  {/* Vibrant Dual Action Buttons */}
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleOpenConsultation}
                      className={`inline-flex items-center gap-2 rounded-full bg-gradient-to-r ${activeTrack.pillGradient} px-6 py-3 text-sm font-bold text-white shadow-[0_10px_24px_rgba(242,101,34,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_28px_rgba(11,23,48,0.25)]`}
                    >
                      <FaCalendarCheck className="text-xs" />
                      <span>{activeTrack.ctaLabel}</span>
                      <FaArrowRight className="text-xs" />
                    </button>

                    <Link
                      to={activeTrack.route}
                      className="inline-flex items-center gap-2 rounded-full border border-[#C9B9A6] bg-white px-5 py-3 text-sm font-bold text-[#0B1730] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0369A1] hover:text-[#0369A1]"
                    >
                      <span>{activeTrack.routeLabel}</span>
                      <FaArrowRight className="text-[11px]" />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Micro Proof Strip */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E6DACB] pt-4 text-[11.5px] font-semibold text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <FaStar className="text-amber-500" />
                  4.9/5 Scholar &amp; Client Rating
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <FaCloud className="text-[#0369A1]" />
                  250+ Clients • 10K+ Trained
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Lively Human Portrait Stage + Floating Proof Cards */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-[540px] py-4 sm:py-6">
              {/* Vibrant Layered Curved Brand Backdrop */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-x-6 inset-y-4 rounded-[40px] bg-gradient-to-tr ${activeTrack.ringGlow} blur-2xl transition-all duration-500`}
              />

              {/* Sculpted Vibrant Geometric Planes Behind Main Portrait */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-8 h-[78%] w-[78%] -rotate-3 rounded-[36px] bg-gradient-to-br from-[#0369A1] via-[#0284C7] to-[#0B1730] shadow-[0_20px_50px_rgba(3,105,161,0.28)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-6 right-4 h-[62%] w-[64%] rotate-3 rounded-[36px] bg-gradient-to-br from-[#F26522] to-[#EA580C] opacity-90 shadow-[0_18px_40px_rgba(242,101,34,0.28)]"
              />

              {/* Main Smiling Executive Portrait Frame */}
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.55, ease: "easeOut" }}
                className="relative z-10 mx-auto w-[78%] overflow-hidden rounded-[32px] border-4 border-white bg-white shadow-[0_24px_60px_rgba(11,23,48,0.2)] sm:w-[74%]"
              >
                <img
                  src="/images/hero-executive.png"
                  alt="Webhead Technologies Executive Advisor"
                  className="aspect-[3/4] w-full object-cover object-top"
                  loading="eager"
                  decoding="async"
                />
                {/* Subtle Bottom Brand Tag Inside Portrait */}
                <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-2xl bg-[#0B1730]/90 px-3.5 py-2 text-white backdrop-blur-md">
                  <div>
                    <p className="font-display text-xs font-bold leading-tight">
                      Webhead Leadership
                    </p>
                    <p className="text-[10px] text-sky-200">
                      AI Research • Enterprise • Academy
                    </p>
                  </div>
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-400 text-[10px] font-bold text-[#0B1730]">
                    ✓
                  </span>
                </div>
              </motion.div>

              {/* Floating Card 1 (Top-Left): Synchronized Live Track Metric Pill */}
              <motion.div
                animate={{ y: [-4, 4, -4] }}
                transition={{
                  duration: 4.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -left-1 top-2 z-20 w-[215px] rounded-2xl border border-white/80 bg-white/95 p-3 shadow-[0_14px_34px_rgba(11,23,48,0.16)] backdrop-blur-md sm:-left-3 sm:w-[235px]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.1em] text-[#0369A1]">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    {activeTrack.liveCard.badge}
                  </span>
                  <span
                    className={`font-display text-sm font-extrabold ${activeTrack.accentText}`}
                  >
                    {activeTrack.liveCard.metric}
                  </span>
                </div>

                <p className="mt-1 truncate text-xs font-bold text-[#0B1730]">
                  {activeTrack.liveCard.title}
                </p>

                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <motion.div
                    key={`bar-${activeTrack.id}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${activeTrack.liveCard.progress}%` }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    className={`h-full rounded-full bg-gradient-to-r ${activeTrack.pillGradient}`}
                  />
                </div>

                <p className="mt-1.5 text-[10px] font-medium text-slate-500">
                  {activeTrack.liveCard.metricLabel}
                </p>
              </motion.div>

              {/* Floating Card 2 (Bottom-Left): Rising Impact Bar Chart */}
              <motion.div
                animate={{ y: [4, -4, 4] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute bottom-3 left-0 z-20 hidden w-[185px] rounded-2xl border border-white/80 bg-white/95 p-3 shadow-[0_14px_34px_rgba(11,23,48,0.16)] backdrop-blur-md sm:block"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-slate-500">
                    Impact Growth
                  </span>
                  <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                    +10K
                  </span>
                </div>

                <div className="mt-2.5 flex h-11 items-end gap-1.5">
                  {IMPACT_BARS.map((heightPct, i) => (
                    <div
                      key={heightPct}
                      style={{ height: `${heightPct}%` }}
                      className={`flex-1 rounded-t-md ${
                        i >= 5
                          ? "bg-gradient-to-t from-[#F26522] to-amber-400"
                          : "bg-gradient-to-t from-[#0369A1] to-sky-400"
                      }`}
                    />
                  ))}
                </div>
              </motion.div>

              {/* Floating Card 3 (Top-Right): Vibrant Verified Tag */}
              <motion.div
                animate={{ y: [-3, 5, -3] }}
                transition={{
                  duration: 4.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.4,
                }}
                className="absolute -right-1 top-12 z-20 hidden rounded-2xl border border-white/80 bg-gradient-to-br from-[#0B1730] to-[#0F274A] px-3.5 py-2.5 text-white shadow-[0_14px_34px_rgba(11,23,48,0.24)] sm:block"
              >
                <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-sky-300">
                  {activeTrack.liveCard.subTag}
                </p>
                <p className="mt-0.5 flex items-center gap-1.5 text-xs font-bold text-white">
                  <FaCheckCircle className="text-[#F26522]" />
                  Senior-Led Delivery
                </p>
              </motion.div>

              {/* Secondary Smiling Engineer Portrait Inset (Bottom-Right) */}
              <motion.div
                animate={{ y: [3, -5, 3] }}
                transition={{
                  duration: 5.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.2,
                }}
                className="absolute -bottom-1 right-0 z-20 flex items-center gap-2.5 rounded-2xl border-2 border-white bg-white/95 p-2 pr-3.5 shadow-[0_16px_38px_rgba(11,23,48,0.2)] backdrop-blur-md sm:right-1"
              >
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border-2 border-[#0369A1]/30 bg-white">
                  <img
                    src="/images/hero-engineer.png"
                    alt="Webhead Senior AI Research Engineer"
                    className="h-full w-full object-cover object-top"
                    loading="eager"
                    decoding="async"
                  />
                  <span className="absolute -bottom-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-white bg-emerald-500 text-[8px] font-bold text-white">
                    ✓
                  </span>
                </div>
                <div>
                  <p className="font-display text-xs font-bold text-[#0B1730]">
                    AI &amp; Research Leads
                  </p>
                  <p className="text-[10.5px] font-semibold text-[#0369A1]">
                    1-on-1 Live Mentorship
                  </p>
                  <div className="mt-0.5 flex items-center gap-0.5 text-[9px] text-amber-400">
                    <FaStar />
                    <FaStar />
                    <FaStar />
                    <FaStar />
                    <FaStar />
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        <HeroStats />
        <TrustBar />
      </Container>
    </section>
  );
};

export default Hero;