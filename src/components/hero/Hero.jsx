import { useEffect, useRef, useState } from "react";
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
  FaPause,
  FaPlay,
  FaRocket,
  FaStar,
} from "react-icons/fa";
import Container from "../common/Container";
import HeroStats from "./HeroStats";
import TrustBar from "./TrustBar";

const AUTO_ROTATE_MS = 4500;
const CLICK_HOLD_MS = 8000;

const HERO_TRACKS = [
  {
    id: "research",
    tabLabel: "AI Research",
    icon: FaFlask,
    eyebrow: "PhD • Master's • IEEE / Scopus / SCI",
    headlineStart: "Publish High-Impact",
    headlineAccent: "AI Research — Faster",
    valueLine:
      "Reproducible PyTorch models, ablation studies & Q1/Q2 manuscript mentorship.",
    pillGradient: "from-[#F26522] to-[#EA580C]",
    accentText: "text-[#F26522]",
    softBg: "bg-orange-50 border-orange-200/90 text-[#C2410C]",
    ringGlow: "from-[#F26522]/30 via-amber-400/20 to-[#0369A1]/25",
    ctaLabel: "Plan My Research Roadmap",
    route: "/research",
    routeLabel: "Explore Research",
    quickWins: [
      "PyTorch Pipelines",
      "IEEE / SCI Prep",
      "LULC & Medical AI",
    ],
    liveCard: {
      badge: "Research Desk • Active",
      title: "IEEE & SCI/SCIE Pipeline",
      metric: "96%",
      metricLabel: "Code & Paper Readiness",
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
    valueLine:
      "Private enterprise LLMs, scalable ERP/CRM platforms & zero-trust cloud builds.",
    pillGradient: "from-[#0369A1] to-[#0284C7]",
    accentText: "text-[#0369A1]",
    softBg: "bg-sky-50 border-sky-200/90 text-[#0369A1]",
    ringGlow: "from-[#0369A1]/30 via-cyan-400/20 to-[#F26522]/25",
    ctaLabel: "Book Architecture Call",
    route: "/solutions",
    routeLabel: "View Solutions",
    quickWins: [
      "LLMs & RAG Agents",
      "ERP / CRM Platforms",
      "Cloud & Zero-Trust",
    ],
    liveCard: {
      badge: "Engineering • Live",
      title: "Enterprise AI & Cloud",
      metric: "250+",
      metricLabel: "Enterprise Clients Served",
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
    valueLine:
      "Mentor-led cohorts, hands-on labs & custom university or corporate upskilling.",
    pillGradient: "from-emerald-600 to-teal-600",
    accentText: "text-emerald-700",
    softBg: "bg-emerald-50 border-emerald-200/90 text-emerald-800",
    ringGlow: "from-emerald-500/25 via-teal-400/20 to-[#0369A1]/25",
    ctaLabel: "Request Cohort Syllabus",
    route: "/training",
    routeLabel: "Browse Academy",
    quickWins: [
      "GenAI & ML Labs",
      "Cloud & Cyber",
      "Corporate & FDPs",
    ],
    liveCard: {
      badge: "Academy • Enrolling",
      title: "Live Instructor Cohorts",
      metric: "10K+",
      metricLabel: "Professionals Trained",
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
    valueLine:
      "Technical patent & copyright filing plus international workshops & conferences.",
    pillGradient: "from-violet-600 to-indigo-600",
    accentText: "text-violet-700",
    softBg: "bg-violet-50 border-violet-200/90 text-violet-800",
    ringGlow: "from-violet-500/25 via-indigo-400/20 to-[#F26522]/25",
    ctaLabel: "Start Patent / Event Brief",
    route: "/contact",
    routeLabel: "Contact IP Desk",
    quickWins: [
      "Patent Drafting",
      "Global Conferences",
      "Seminars & FDPs",
    ],
    liveCard: {
      badge: "IP & Events • Verified",
      title: "Patents & Academic Events",
      metric: "100%",
      metricLabel: "End-to-End Filing Support",
      progress: 98,
      subTag: "Universities & Innovators",
    },
  },
];

const IMPACT_BARS = [42, 58, 52, 74, 68, 88, 96];

const Hero = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isManuallyPaused, setIsManuallyPaused] = useState(false);
  const [isClickHold, setIsClickHold] = useState(false);
  const holdTimerRef = useRef(null);

  const activeTrack = HERO_TRACKS[activeIndex];
  const isPaused = isHovered || isManuallyPaused || isClickHold;

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_TRACKS.length);
    }, AUTO_ROTATE_MS);
    return () => clearInterval(timer);
  }, [isPaused]);

  useEffect(() => {
    return () => {
      if (holdTimerRef.current) {
        clearTimeout(holdTimerRef.current);
      }
    };
  }, []);

  const handleOpenConsultation = () => {
    window.dispatchEvent(new Event("open-consultation"));
  };

  const handleSelectTrack = (index) => {
    setActiveIndex(index);
    setIsClickHold(true);
    if (holdTimerRef.current) {
      clearTimeout(holdTimerRef.current);
    }
    holdTimerRef.current = setTimeout(() => {
      setIsClickHold(false);
    }, CLICK_HOLD_MS);
  };

  const handleToggleAutoPlay = () => {
    setIsManuallyPaused((prev) => !prev);
    setIsClickHold(false);
    if (holdTimerRef.current) {
      clearTimeout(holdTimerRef.current);
    }
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#EFE9E1] via-[#F5F0EA] to-[#E5DBD0] pt-[134px] pb-10 sm:pt-[140px] lg:pt-[144px] lg:pb-12">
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
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-8">
          {/* LEFT COLUMN: Vibrant Auto-Rotating Interactive Command Studio */}
          <div
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="lg:col-span-6"
          >
            {/* Live Interactive Status Bar + Auto-Rotate Control */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#C9B9A6] bg-white/95 px-3.5 py-1.5 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#0B1730] shadow-xs">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                <span>Interactive Hub • India &amp; GCC</span>
              </div>

              <button
                type="button"
                onClick={handleToggleAutoPlay}
                aria-label={
                  isManuallyPaused
                    ? "Resume tab auto-rotation"
                    : "Pause tab auto-rotation"
                }
                className="inline-flex items-center gap-1.5 rounded-full border border-[#C9B9A6] bg-white/95 px-3 py-1.5 text-[10.5px] font-bold uppercase tracking-[0.1em] text-[#0369A1] shadow-xs transition hover:border-[#F26522] hover:text-[#F26522]"
              >
                {isManuallyPaused ? (
                  <>
                    <FaPlay className="text-[9px]" />
                    <span>Paused</span>
                  </>
                ) : (
                  <>
                    <FaPause className="text-[9px]" />
                    <span>Auto</span>
                  </>
                )}
              </button>
            </div>

            {/* Interactive 4-Track Switcher Pills */}
            <div
              role="tablist"
              aria-label="Webhead Capabilities"
              className="mt-3.5 grid grid-cols-2 gap-2 sm:grid-cols-4"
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
                    className={`group relative overflow-hidden rounded-xl border px-2.5 py-2.5 text-left transition-all duration-200 ${
                      isSelected
                        ? `border-transparent bg-gradient-to-r ${track.pillGradient} text-white shadow-[0_8px_20px_rgba(11,23,48,0.16)]`
                        : "border-[#D4C6B6] bg-white/90 text-slate-700 hover:-translate-y-0.5 hover:border-[#F26522] hover:bg-white"
                    }`}
                  >
                    <div className="flex items-center gap-1.5">
                      <Icon
                        className={`shrink-0 text-xs ${
                          isSelected
                            ? "text-white"
                            : "text-[#0369A1] group-hover:text-[#F26522]"
                        }`}
                      />
                      <span className="truncate text-[11px] font-bold">
                        {track.tabLabel}
                      </span>
                    </div>

                    {isSelected && !isPaused && (
                      <motion.span
                        key={`progress-${track.id}-${activeIndex}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{
                          duration: AUTO_ROTATE_MS / 1000,
                          ease: "linear",
                        }}
                        style={{ transformOrigin: "left" }}
                        className="absolute inset-x-0 bottom-0 h-[3px] bg-white/75"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Dynamic Interactive Stage Card */}
            <div className="relative mt-3.5 overflow-hidden rounded-3xl border border-[#C9B9A6]/90 bg-white/95 shadow-[0_18px_45px_rgba(74,50,34,0.09)] backdrop-blur-md">
              {/* Vibrant Active-Track Top Rim Bar */}
              <div
                className={`h-1 w-full bg-gradient-to-r transition-all duration-300 ${activeTrack.pillGradient}`}
              />

              <div className="p-5 sm:p-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTrack.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: "easeOut" }}
                  >
                    {/* Track Eyebrow */}
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] ${activeTrack.softBg}`}
                    >
                      <FaRocket className="text-[10px]" />
                      {activeTrack.eyebrow}
                    </span>

                    {/* Dynamic Punchy 2-Line Display Headline */}
                    <h1 className="font-display mt-3 text-[28px] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#0B1730] sm:text-4xl lg:text-[38px]">
                      {activeTrack.headlineStart}{" "}
                      <span
                        className={`block bg-gradient-to-r ${activeTrack.pillGradient} bg-clip-text text-transparent`}
                      >
                        {activeTrack.headlineAccent}
                      </span>
                    </h1>

                    {/* Crisp 1-Line Track Value Statement */}
                    <p className="mt-2.5 text-[13.5px] leading-relaxed text-slate-600">
                      {activeTrack.valueLine}
                    </p>

                    {/* Balanced 3-Column Quick-Action Chips */}
                    <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
                      {activeTrack.quickWins.map((win) => (
                        <button
                          key={win}
                          type="button"
                          onClick={handleOpenConsultation}
                          className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200/90 bg-[#FAF7F3] px-2.5 py-2 text-[11.5px] font-semibold text-slate-800 transition hover:-translate-y-0.5 hover:border-[#F26522] hover:bg-orange-50/70 hover:text-[#F26522]"
                        >
                          <FaCheckCircle
                            className={`shrink-0 text-[11px] ${activeTrack.accentText}`}
                          />
                          <span className="truncate">{win}</span>
                        </button>
                      ))}
                    </div>

                    {/* Vibrant Dual Action Buttons */}
                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={handleOpenConsultation}
                        className={`inline-flex items-center gap-2 rounded-full bg-gradient-to-r ${activeTrack.pillGradient} px-5 py-2.5 text-[13px] font-bold text-white shadow-[0_8px_22px_rgba(11,23,48,0.2)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_26px_rgba(11,23,48,0.26)]`}
                      >
                        <FaCalendarCheck className="text-xs" />
                        <span>{activeTrack.ctaLabel}</span>
                        <FaArrowRight className="text-[11px]" />
                      </button>

                      <Link
                        to={activeTrack.route}
                        className="inline-flex items-center gap-2 rounded-full border border-[#C9B9A6] bg-white px-5 py-2.5 text-[13px] font-bold text-[#0B1730] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0369A1] hover:text-[#0369A1]"
                      >
                        <span>{activeTrack.routeLabel}</span>
                        <FaArrowRight className="text-[11px]" />
                      </Link>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Micro Proof Strip + Interactive Dot Switcher */}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E6DACB] pt-3.5 text-[11.5px] font-semibold text-slate-600">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                    <span className="inline-flex items-center gap-1.5">
                      <FaStar className="text-amber-500" />
                      4.9/5 Rating
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <FaCloud className="text-[#0369A1]" />
                      250+ Clients • 10K+ Trained
                    </span>
                  </div>

                  {/* Interactive Slide Dots */}
                  <div className="flex items-center gap-1.5">
                    {HERO_TRACKS.map((t, i) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => handleSelectTrack(i)}
                        aria-label={`Show ${t.tabLabel}`}
                        className={`h-2 rounded-full transition-all ${
                          i === activeIndex
                            ? `w-5 bg-gradient-to-r ${t.pillGradient}`
                            : "w-2 bg-[#D4C6B6] hover:bg-[#0369A1]"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Balanced Human Portrait Stage */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-[540px] px-2 pt-3 pb-4">
              {/* Soft Dynamic Ambient Glow */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-x-8 inset-y-4 rounded-[36px] bg-gradient-to-tr ${activeTrack.ringGlow} blur-2xl transition-all duration-500`}
              />

              {/* Sculpted Brand Planes Behind Portrait */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-6 top-6 h-[82%] w-[74%] -rotate-3 rounded-[32px] bg-gradient-to-br from-[#0369A1] via-[#0284C7] to-[#0B1730] shadow-[0_18px_42px_rgba(3,105,161,0.26)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-5 right-6 h-[64%] w-[60%] rotate-3 rounded-[32px] bg-gradient-to-br from-[#F26522] to-[#EA580C] opacity-90 shadow-[0_16px_36px_rgba(242,101,34,0.24)]"
              />

              {/* Main Smiling Executive Portrait Frame */}
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="relative z-10 mx-auto w-[72%] max-w-[360px] overflow-hidden rounded-[30px] border-4 border-white bg-gradient-to-b from-[#F4F8FD] via-white to-[#FAF6F0] shadow-[0_22px_54px_rgba(11,23,48,0.2)]"
              >
                <img
                  src="/images/hero-executive.png"
                  alt="Webhead Technologies Executive Advisor"
                  className="h-[340px] w-full object-cover object-top sm:h-[375px]"
                  loading="eager"
                  decoding="async"
                />
              </motion.div>

              {/* Floating Card 1 (Top-Left): Synchronized Live Track Metric Pill */}
              <motion.div
                animate={{ y: [-3, 3, -3] }}
                transition={{
                  duration: 4.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute left-0 top-3 z-20 w-[205px] rounded-2xl border border-white/90 bg-white/95 p-3 shadow-[0_14px_32px_rgba(11,23,48,0.16)] backdrop-blur-md sm:w-[225px]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[9.5px] font-bold uppercase tracking-[0.1em] text-[#0369A1]">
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

                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <motion.div
                    key={`bar-${activeTrack.id}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${activeTrack.liveCard.progress}%` }}
                    transition={{ duration: 0.65, ease: "easeOut" }}
                    className={`h-full rounded-full bg-gradient-to-r ${activeTrack.pillGradient}`}
                  />
                </div>

                <p className="mt-1 text-[10px] font-medium text-slate-500">
                  {activeTrack.liveCard.metricLabel}
                </p>
              </motion.div>

              {/* Floating Card 2 (Top-Right): Vibrant Dark-Navy Trust Pill */}
              <motion.div
                animate={{ y: [-3, 4, -3] }}
                transition={{
                  duration: 4.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.35,
                }}
                className="absolute right-0 top-6 z-20 hidden rounded-2xl border border-white/80 bg-gradient-to-br from-[#0B1730] to-[#0F274A] px-3.5 py-2.5 text-white shadow-[0_14px_32px_rgba(11,23,48,0.24)] sm:block"
              >
                <p className="text-[9.5px] font-bold uppercase tracking-[0.12em] text-sky-300">
                  {activeTrack.liveCard.subTag}
                </p>
                <p className="mt-0.5 flex items-center gap-1.5 text-xs font-bold text-white">
                  <FaCheckCircle className="text-[#F26522]" />
                  Senior-Led Delivery
                </p>
              </motion.div>

              {/* Floating Card 3 (Bottom-Left): Impact Growth Mini Chart */}
              <motion.div
                animate={{ y: [3, -3, 3] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute bottom-2 left-0 z-20 hidden w-[178px] rounded-2xl border border-white/90 bg-white/95 p-3 shadow-[0_14px_32px_rgba(11,23,48,0.16)] backdrop-blur-md sm:block"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[9.5px] font-bold uppercase tracking-[0.1em] text-slate-500">
                    Impact Growth
                  </span>
                  <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[9.5px] font-bold text-emerald-700">
                    +10K
                  </span>
                </div>

                <div className="mt-2 flex h-10 items-end gap-1.5">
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

              {/* Floating Card 4 (Mid-Lower Right): Smiling Engineer Badge */}
              <motion.div
                animate={{ y: [3, -4, 3] }}
                transition={{
                  duration: 5.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.2,
                }}
                className="absolute bottom-10 right-0 z-20 flex items-center gap-2.5 rounded-2xl border-2 border-white bg-white/95 p-2 pr-3 shadow-[0_16px_36px_rgba(11,23,48,0.2)] backdrop-blur-md"
              >
                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border-2 border-[#0369A1]/30 bg-white">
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
                  <p className="font-display text-xs font-bold leading-tight text-[#0B1730]">
                    AI &amp; Research Leads
                  </p>
                  <p className="text-[10px] font-semibold text-[#0369A1]">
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