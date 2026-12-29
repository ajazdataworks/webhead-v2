import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaArrowRight,
  FaBrain,
  FaCalendarCheck,
  FaCheckCircle,
  FaComments,
  FaFlask,
  FaGlobeAsia,
  FaGraduationCap,
  FaMicrophone,
  FaPaperPlane,
  FaRedoAlt,
  FaShieldAlt,
  FaStop,
  FaTimes,
  FaWhatsapp,
} from "react-icons/fa";

const ADVISOR_NAME = "Zara";
const WHATSAPP_NUMBER = "919103554208"; // Digits-only for wa.me
const STORAGE_KEY = "webhead_zara_chat_state_v3";
const NUDGE_DISMISSED_KEY = "webhead_zara_nudge_dismissed_v1";

const REGION_OPTIONS = [
  "India",
  "Qatar / GCC",
  "UAE / Saudi Arabia",
  "UK / Europe",
  "USA / Canada",
  "Other Country",
];

const INTEREST_OPTIONS = [
  {
    id: "research",
    icon: "flask",
    label: "PhD / Master's AI Research & Publications",
    shortLabel: "AI Research & Publications",
    tagline: "IEEE • Scopus • SCI/SCIE • PyTorch",
    route: "/research",
    routeCta: "Explore Research Tracks",
    followUps: [
      "How do you support IEEE / Scopus / SCI papers?",
      "Can you help with my custom domain dataset & model?",
      "What is the typical timeline for a research paper?",
    ],
  },
  {
    id: "training",
    icon: "grad",
    label: "Webhead Academy Training Programs",
    shortLabel: "Training & Bootcamps",
    tagline: "AI/ML • Cloud • Cyber • Full Stack",
    route: "/training",
    routeCta: "Browse Academy Programs",
    followUps: [
      "Which AI, Cloud & Cyber Security cohorts are open?",
      "Do you offer corporate or faculty (FDP) training?",
      "Are live labs and certifications included?",
    ],
  },
  {
    id: "enterprise",
    icon: "brain",
    label: "Enterprise AI, Software & Cloud Solutions",
    shortLabel: "Enterprise AI & Software",
    tagline: "LLMs • RAG • ERP/CRM • DevOps",
    route: "/solutions",
    routeCta: "View Enterprise Solutions",
    followUps: [
      "Can you build custom LLM / RAG or automation tools?",
      "Do you handle ERP/CRM and cloud migrations?",
      "How do we kick off a project discovery call?",
    ],
  },
  {
    id: "ip-events",
    icon: "shield",
    label: "Patent, Copyright & Workshops / Conferences",
    shortLabel: "Patents & Academic Events",
    tagline: "IP Filing • FDPs • Seminars & Webinars",
    route: "/contact",
    routeCta: "Connect With IP & Events Desk",
    followUps: [
      "How does your patent & copyright drafting support work?",
      "Can you organize a university workshop or webinar?",
      "How soon can we schedule a consultation?",
    ],
  },
];

const ROUTE_NUDGES = {
  "/": "Hi! I'm Zara. Need help with AI Research, Training, or Enterprise Solutions?",
  "/research":
    "Working on a PhD/Master's paper or IEEE/Scopus publication? Ask Zara →",
  "/training":
    "Looking for the next AI, Cloud, or Cyber Security cohort syllabus? Ask Zara →",
  "/solutions":
    "Planning an AI, Cloud, or Enterprise Software project? Let's map it out →",
  "/industries":
    "Want to see how Webhead delivers for your industry? Ask Zara →",
  "/contact":
    "Want an instant answer before submitting a form? Chat with Zara →",
};

function getInterestIcon(key) {
  if (key === "flask") return FaFlask;
  if (key === "grad") return FaGraduationCap;
  if (key === "brain") return FaBrain;
  return FaShieldAlt;
}

function getTimeGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

function getTimeLabel() {
  return new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function getRegionBucket(regionRaw) {
  const r = (regionRaw || "").toLowerCase();
  if (
    r.includes("qatar") ||
    r.includes("gcc") ||
    r.includes("uae") ||
    r.includes("dubai") ||
    r.includes("saudi") ||
    r.includes("oman") ||
    r.includes("kuwait") ||
    r.includes("bahrain") ||
    r.includes("gulf")
  ) {
    return "gcc";
  }
  if (
    r.includes("india") ||
    r.includes("hyderabad") ||
    r.includes("srinagar") ||
    r.includes("kashmir") ||
    r.includes("delhi") ||
    r.includes("bangalore") ||
    r.includes("mumbai")
  ) {
    return "india";
  }
  return "global";
}

function getDeskLabel(regionRaw) {
  const bucket = getRegionBucket(regionRaw);
  if (bucket === "gcc") return "GCC Advisor Desk";
  if (bucket === "india") return "India Advisor Desk";
  return "Global Advisor Desk";
}

function buildBriefCardData(name, region, interestObj) {
  const bucket = getRegionBucket(region);

  const regionalProof = {
    india:
      "Backed by our Hyderabad & Srinagar offices, we support scholars, universities, and enterprises across India with seamless IST mentorship.",
    gcc: "Through our dedicated Qatar & GCC desk, we partner with scholars, universities, and enterprise leaders across Qatar, UAE, Saudi Arabia & the Gulf.",
    global: `For clients and researchers in ${region}, our senior team delivers flexible 1-on-1 remote collaboration across time zones to international standards.`,
  }[bucket];

  const domainBrief = {
    research:
      "End-to-end PhD & Master's AI research—reproducible Python/PyTorch models, ablation studies, and IEEE, Scopus, SCI/SCIE, Springer & Elsevier manuscript readiness across LULC, Agri-AI, Medical AI & Geoscience.",
    training:
      "10,000+ learners trained via live instructor-led online, hybrid & corporate cohorts in AI/ML, GenAI, Cloud (AWS/Azure/GCP), Cybersecurity, Power BI & Full Stack with hands-on labs.",
    enterprise:
      "Production-ready LLMs, RAG pipelines, Computer Vision, scalable ERP/CRM platforms, Cloud & DevOps migrations, and Zero-Trust Cybersecurity.",
    "ip-events":
      "Technical patent & copyright drafting support plus co-hosted Conferences, Faculty Development Programs (FDPs), Workshops, Seminars & Webinars.",
  }[interestObj.id];

  return {
    title: interestObj.shortLabel,
    tagline: interestObj.tagline,
    icon: interestObj.icon,
    proficiency: domainBrief,
    regionLabel: `Track Record for ${region}`,
    regionalProof,
    route: interestObj.route,
    routeCta: interestObj.routeCta,
    closingLine: `Ask me any question below, ${name}, or tap WhatsApp anytime for a tailored roadmap.`,
  };
}

function createWelcomeMessage() {
  return {
    id: "welcome",
    sender: "bot",
    isWelcomeCard: true,
    time: getTimeLabel(),
    text: `${getTimeGreeting()}! I'm **${ADVISOR_NAME}**, your Senior Advisor at **Webhead Technologies**. May I know your good name so I can guide you personally?`,
  };
}

function loadSavedState() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed?.messages) || parsed.messages.length === 0) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function renderFormattedText(text) {
  const parts = String(text || "").split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="font-semibold text-slate-950">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

const WebheadChatbot = () => {
  const location = useLocation();
  const saved = useRef(loadSavedState()).current;

  const [isOpen, setIsOpen] = useState(false);
  const [showNudge, setShowNudge] = useState(false);
  const [step, setStep] = useState(saved?.step || "ask_name");
  const [visitorName, setVisitorName] = useState(saved?.visitorName || "");
  const [visitorRegion, setVisitorRegion] = useState(
    saved?.visitorRegion || ""
  );
  const [selectedInterest, setSelectedInterest] = useState(
    saved?.selectedInterest || null
  );
  const [messages, setMessages] = useState(
    () => saved?.messages || [createWelcomeMessage()]
  );
  const [qaCount, setQaCount] = useState(saved?.qaCount || 0);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);

  const bottomRef = useRef(null);
  const recognitionRef = useRef(null);
  const typingTimerRef = useRef(null);

  const speechSupported =
    typeof window !== "undefined" &&
    Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);

  useEffect(() => {
    try {
      sessionStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          step,
          visitorName,
          visitorRegion,
          selectedInterest,
          messages: messages.slice(-30),
          qaCount,
        })
      );
    } catch {
      // ignore
    }
  }, [step, visitorName, visitorRegion, selectedInterest, messages, qaCount]);

  useEffect(() => {
    if (isOpen) {
      setShowNudge(false);
      return;
    }

    try {
      if (sessionStorage.getItem(NUDGE_DISMISSED_KEY)) return;
    } catch {
      // ignore
    }

    setShowNudge(false);
    const timer = setTimeout(() => {
      setShowNudge(true);
    }, 7000);

    return () => clearTimeout(timer);
  }, [location.pathname, isOpen]);

  useEffect(() => {
    if (isOpen) {
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isLoading, isOpen, step]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  useEffect(() => {
    return () => {
      clearTimeout(typingTimerRef.current);
      recognitionRef.current?.stop?.();
    };
  }, []);

  const appendMessage = (sender, text, extra = {}) => {
    setMessages((prev) => [
      ...prev,
      {
        id: `${sender}-${Date.now()}-${Math.random()}`,
        sender,
        text,
        time: getTimeLabel(),
        ...extra,
      },
    ]);
  };

  const replyWithPacing = (text, extra = {}, nextStep = null) => {
    setIsLoading(true);
    clearTimeout(typingTimerRef.current);
    typingTimerRef.current = setTimeout(() => {
      appendMessage("bot", text, extra);
      if (nextStep) setStep(nextStep);
      setIsLoading(false);
    }, 450);
  };

  const handleDismissNudge = (e) => {
    e.stopPropagation();
    setShowNudge(false);
    try {
      sessionStorage.setItem(NUDGE_DISMISSED_KEY, "1");
    } catch {
      // ignore
    }
  };

  const handleOpenChat = () => {
    setShowNudge(false);
    setIsOpen(true);
  };

  const handleNameSubmit = (rawName) => {
    const cleaned = rawName
      .trim()
      .replace(/^(hi|hello|hey|my name is|i am|i'm|this is)\s+/i, "")
      .replace(/[^a-zA-Z\s.'-]/g, "")
      .trim();

    if (!cleaned) return;

    const formattedName = cleaned
      .split(/\s+/)
      .slice(0, 3)
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ");

    setVisitorName(formattedName);
    appendMessage("user", rawName.trim());
    replyWithPacing(
      `Pleasure to meet you, **${formattedName}**! Which country or region are you connecting from?`,
      {},
      "ask_region"
    );
  };

  const handleRegionSelect = (rawRegion) => {
    const region = rawRegion.trim();
    if (!region) return;

    setVisitorRegion(region);
    appendMessage("user", region);
    replyWithPacing(
      `Wonderful, **${visitorName}** — we actively serve clients and scholars across **${region}**. What would you like to explore today?`,
      {},
      "ask_interest"
    );
  };

  const handleInterestSelect = (interestObj) => {
    setSelectedInterest(interestObj);
    appendMessage("user", interestObj.label);
    const briefCard = buildBriefCardData(visitorName, visitorRegion, interestObj);
    replyWithPacing(
      `Excellent choice, **${visitorName}**! Here is our executive brief for **${interestObj.shortLabel}**:`,
      { briefCard },
      "chat"
    );
  };

  const sendLiveQuestion = async (rawText) => {
    const text = rawText.trim();
    if (!text || isLoading) return;

    const userMsg = {
      id: `user-${Date.now()}`,
      sender: "user",
      text,
      time: getTimeLabel(),
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput("");
    setIsLoading(true);

    try {
      const historyForApi = nextMessages
        .filter((m) => m.id !== "welcome")
        .map(({ sender, text: msgText }) => ({ sender, text: msgText }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: historyForApi,
          visitor: {
            name: visitorName,
            region: visitorRegion,
            interest: selectedInterest?.label || "",
          },
        }),
      });

      const data = await res.json().catch(() => ({}));
      const botText =
        data?.reply ||
        `${visitorName}, I'd love to give you a tailored answer directly—tap WhatsApp below to connect with our specialist right now!`;

      setQaCount((c) => c + 1);
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          sender: "bot",
          text: botText,
          time: getTimeLabel(),
          showWhatsAppPrompt: true,
        },
      ]);
    } catch {
      setQaCount((c) => c + 1);
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          sender: "bot",
          text: `${visitorName}, tap WhatsApp below to connect directly with our ${getDeskLabel(
            visitorRegion
          )} right away!`,
          time: getTimeLabel(),
          showWhatsAppPrompt: true,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const val = input.trim();
    if (!val || isLoading) return;

    setInput("");

    if (step === "ask_name") {
      handleNameSubmit(val);
    } else if (step === "ask_region") {
      handleRegionSelect(val);
    } else if (step === "ask_interest") {
      const customObj = {
        id: "research",
        icon: "flask",
        label: val,
        shortLabel: val,
        tagline: "Custom Enquiry",
        followUps: [],
      };
      setSelectedInterest(customObj);
      setStep("chat");
      sendLiveQuestion(val);
    } else {
      sendLiveQuestion(val);
    }
  };

  const handleToggleVoice = () => {
    if (!speechSupported) return;

    if (isListening) {
      recognitionRef.current?.stop?.();
      setIsListening(false);
      return;
    }

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript || "";
      if (transcript) {
        setInput((prev) => (prev ? `${prev} ${transcript}` : transcript));
      }
    };

    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);

    recognitionRef.current = recognition;
    setIsListening(true);
    recognition.start();
  };

  const handleReset = () => {
    clearTimeout(typingTimerRef.current);
    setStep("ask_name");
    setVisitorName("");
    setVisitorRegion("");
    setSelectedInterest(null);
    setQaCount(0);
    setInput("");
    setIsLoading(false);
    setMessages([createWelcomeMessage()]);
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const handleBookConsultation = () => {
    setIsOpen(false);
    setTimeout(() => {
      window.dispatchEvent(new Event("open-consultation"));
    }, 100);
  };

  const deskLabel = getDeskLabel(visitorRegion);
  const lastUserQuestion =
    step === "chat"
      ? [...messages].reverse().find((m) => m.sender === "user")?.text
      : "";

  const waPrefillLines = [
    `Hi Webhead Technologies Team,`,
    visitorName ? `Name: ${visitorName}` : null,
    visitorRegion ? `Region: ${visitorRegion}` : null,
    selectedInterest ? `Interest: ${selectedInterest.label}` : null,
    lastUserQuestion && lastUserQuestion !== selectedInterest?.label
      ? `Question: ${lastUserQuestion}`
      : null,
    `I would like to discuss this further on WhatsApp.`,
  ]
    .filter(Boolean)
    .join("\n");

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    waPrefillLines
  )}`;

  const nudgeText =
    ROUTE_NUDGES[location.pathname] ||
    "Hi! I'm Zara. Have a question about Webhead Technologies? Let's chat →";

  const stepNumber =
    step === "ask_name"
      ? 1
      : step === "ask_region"
      ? 2
      : step === "ask_interest"
      ? 3
      : 4;

  const placeholderText =
    step === "ask_name"
      ? "Enter your name (e.g., Dr. Ahmed / Priya)..."
      : step === "ask_region"
      ? "Type your country or tap a region..."
      : step === "ask_interest"
      ? "Select a focus area above or type..."
      : `Ask ${ADVISOR_NAME} anything, ${visitorName}...`;

  return (
    <div className="fixed bottom-5 left-5 z-[140] flex flex-col items-start">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="mb-3 flex h-[565px] max-h-[82vh] w-[calc(100vw-2.5rem)] max-w-[405px] flex-col overflow-hidden rounded-[26px] border border-slate-300/90 bg-white shadow-[0_24px_70px_rgba(11,23,48,0.28)]"
            role="dialog"
            aria-label="Zara — Webhead Senior Advisor"
          >
            {/* Executive Dark-Navy Header */}
            <div className="relative overflow-hidden bg-gradient-to-br from-[#0B1730] via-[#0F274A] to-[#0369A1] px-4 py-3.5 text-white">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[#F26522]/30 blur-2xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-[#0369A1] via-[#F26522] to-[#C81E2B]"
              />

              <div className="relative z-10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#F26522] to-[#C81E2B] font-display text-base font-extrabold text-white shadow-md ring-2 ring-white/20">
                    Z
                    <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-[#0B1730] bg-emerald-400" />
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-display text-sm font-bold tracking-tight text-white">
                        {ADVISOR_NAME}
                      </h3>
                      <span className="rounded-full bg-white/15 px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-[0.12em] text-sky-200">
                        Senior Advisor
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11px] font-medium text-sky-100/85">
                      {visitorName
                        ? `Assisting ${visitorName}${
                            visitorRegion ? ` • ${visitorRegion}` : ""
                          }`
                        : "Webhead Technologies "}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handleReset}
                    title="Start new conversation"
                    aria-label="Start new conversation"
                    className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/10 text-xs text-sky-100 transition hover:bg-white/20 hover:text-white"
                  >
                    <FaRedoAlt />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    title="Close chat"
                    aria-label="Close chat"
                    className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/10 text-sm text-sky-100 transition hover:bg-[#F26522] hover:text-white"
                  >
                    <FaTimes />
                  </button>
                </div>
              </div>
            </div>

            {/* Subtle 3-Step Progress Strip */}
            {stepNumber <= 3 && (
              <div className="flex items-center justify-between border-b border-slate-200/80 bg-[#F4FAFF] px-4 py-1.5 text-[10.5px] font-semibold text-slate-600">
                <span className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F26522]" />
                  {stepNumber === 1
                    ? "Step 1 of 3 • Introduce Yourself"
                    : stepNumber === 2
                    ? "Step 2 of 3 • Your Region"
                    : "Step 3 of 3 • Choose Focus Area"}
                </span>
                <div className="flex items-center gap-1">
                  {[1, 2, 3].map((n) => (
                    <span
                      key={n}
                      className={`h-1.5 rounded-full transition-all ${
                        n <= stepNumber
                          ? "w-5 bg-[#0369A1]"
                          : "w-2 bg-slate-300"
                      }`}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Messages Canvas */}
            <div className="flex-1 space-y-3.5 overflow-y-auto bg-gradient-to-b from-[#F4F7FB] to-[#EEF3F9] px-4 py-4">
              {messages.map((msg) => {
                const isUser = msg.sender === "user";

                if (msg.isWelcomeCard) {
                  return (
                    <div
                      key={msg.id}
                      className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm"
                    >
                      <div className="border-b border-slate-100 bg-gradient-to-r from-[#F4FAFF] to-[#FFF7F2] px-4 py-2.5">
                        <div className="flex flex-wrap items-center gap-2 text-[10px] font-bold uppercase tracking-[0.1em] text-[#0369A1]">
                          <span className="inline-flex items-center gap-1">
                            <FaCheckCircle className="text-[#F26522]" />
                            250+ Clients
                          </span>
                          <span className="text-slate-300">•</span>
                          <span className="inline-flex items-center gap-1">
                            <FaCheckCircle className="text-emerald-600" />
                            10K+ Trained
                          </span>
                          <span className="text-slate-300">•</span>
                          <span>IEEE / Scopus / SCI</span>
                        </div>
                      </div>

                      <div className="p-4">
                        <p className="text-[13px] leading-relaxed text-slate-700">
                          {renderFormattedText(msg.text)}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {[
                            "AI Research",
                            "Webhead Academy",
                            "Enterprise AI",
                            "Patents & IP",
                          ].map((pill) => (
                            <span
                              key={pill}
                              className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[10.5px] font-semibold text-slate-600"
                            >
                              {pill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                }

                return (
                  <div key={msg.id} className="space-y-2">
                    <div
                      className={`flex items-end gap-2 ${
                        isUser ? "justify-end" : "justify-start"
                      }`}
                    >
                      {!isUser && (
                        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#0B1730] to-[#0369A1] font-display text-[11px] font-bold text-white shadow-xs">
                          Z
                        </div>
                      )}

                      <div className="max-w-[84%]">
                        <div
                          className={`whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed shadow-xs ${
                            isUser
                              ? "rounded-br-sm bg-gradient-to-r from-[#0369A1] to-[#0284C7] text-white"
                              : "rounded-bl-sm border border-slate-200/90 bg-white text-slate-700"
                          }`}
                        >
                          {isUser ? msg.text : renderFormattedText(msg.text)}
                        </div>
                        {msg.time && (
                          <span
                            className={`mt-1 block text-[10px] font-medium text-slate-400 ${
                              isUser ? "text-right" : "text-left"
                            }`}
                          >
                            {msg.time}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Rich Executive Brief Card */}
                    {msg.briefCard && (() => {
                      const BriefIcon = getInterestIcon(msg.briefCard.icon);
                      return (
                        <div className="ml-9 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                          <div className="flex items-center gap-2.5 border-b border-slate-100 bg-gradient-to-r from-[#0B1730] to-[#0369A1] px-3.5 py-2.5 text-white">
                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/15 text-sm text-sky-200">
                              <BriefIcon />
                            </div>
                            <div className="min-w-0">
                              <p className="font-display truncate text-xs font-bold">
                                {msg.briefCard.title}
                              </p>
                              <p className="truncate text-[10px] text-sky-200">
                                {msg.briefCard.tagline}
                              </p>
                            </div>
                          </div>

                          <div className="space-y-2.5 p-3.5 text-[12px] leading-relaxed text-slate-600">
                            <div>
                              <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#0369A1]">
                                Our Proficiency
                              </span>
                              <p className="mt-0.5">{msg.briefCard.proficiency}</p>
                            </div>

                            <div className="rounded-xl border border-sky-100 bg-[#F4FAFF] p-2.5">
                              <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#F26522]">
                                <FaGlobeAsia />
                                {msg.briefCard.regionLabel}
                              </span>
                              <p className="mt-0.5 text-[11.5px] text-slate-700">
                                {msg.briefCard.regionalProof}
                              </p>
                            </div>

                            <p className="text-[11.5px] font-medium text-slate-700">
                              {msg.briefCard.closingLine}
                            </p>

                            {msg.briefCard.route && (
                              <Link
                                to={msg.briefCard.route}
                                onClick={() => setIsOpen(false)}
                                className="inline-flex items-center gap-1.5 text-[11.5px] font-bold text-[#0369A1] transition hover:text-[#F26522]"
                              >
                                <span>{msg.briefCard.routeCta}</span>
                                <FaArrowRight className="text-[10px]" />
                              </Link>
                            )}
                          </div>
                        </div>
                      );
                    })()}

                    {/* Motivating WhatsApp Call/Chat Card after Q&A replies */}
                    {msg.showWhatsAppPrompt && (
                      <div className="ml-9 rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 via-white to-teal-50 p-3 shadow-xs">
                        <p className="text-[11.5px] font-bold text-emerald-950">
                          Ready for a personalized roadmap, {visitorName}?
                        </p>
                        <p className="mt-0.5 text-[11px] leading-snug text-emerald-800">
                          Connect directly with our {deskLabel} on WhatsApp with
                          your details pre-filled.
                        </p>
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-3.5 py-1.5 text-[11px] font-bold text-white shadow-xs transition hover:bg-[#1EBE5D]"
                        >
                          <FaWhatsapp className="text-sm" />
                          <span>Call / Chat on WhatsApp</span>
                        </a>
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Step 2: Region Quick-Select Chips */}
              {step === "ask_region" && !isLoading && (
                <div className="ml-9 flex flex-wrap gap-1.5 pt-0.5">
                  {REGION_OPTIONS.map((region) => (
                    <button
                      key={region}
                      type="button"
                      onClick={() => handleRegionSelect(region)}
                      className="rounded-full border border-sky-200 bg-white px-3 py-1.5 text-[11.5px] font-semibold text-[#0369A1] shadow-2xs transition hover:border-[#F26522] hover:bg-orange-50 hover:text-[#F26522]"
                    >
                      {region}
                    </button>
                  ))}
                </div>
              )}

              {/* Step 3: Interest Choice Cards */}
              {step === "ask_interest" && !isLoading && (
                <div className="ml-9 grid grid-cols-1 gap-2 pt-0.5">
                  {INTEREST_OPTIONS.map((item) => {
                    const Icon = getInterestIcon(item.icon);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleInterestSelect(item)}
                        className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-left shadow-2xs transition hover:border-[#F26522] hover:bg-orange-50/40"
                      >
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#DFF2FF] text-xs text-[#0369A1] transition group-hover:bg-[#F26522] group-hover:text-white">
                          <Icon />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-xs font-bold text-slate-900 group-hover:text-[#F26522]">
                            {item.shortLabel}
                          </p>
                          <p className="truncate text-[10.5px] text-slate-500">
                            {item.tagline}
                          </p>
                        </div>
                        <FaArrowRight className="text-[10px] text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-[#F26522]" />
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Step 4: Follow-Up Q&A Chips */}
              {step === "chat" &&
                qaCount === 0 &&
                !isLoading &&
                selectedInterest?.followUps?.length > 0 && (
                  <div className="ml-9 flex flex-wrap gap-1.5 pt-0.5">
                    {selectedInterest.followUps.map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => sendLiveQuestion(q)}
                        className="rounded-full border border-orange-200 bg-white px-3 py-1.5 text-left text-[11px] font-semibold text-[#C81E2B] shadow-2xs transition hover:border-[#0369A1] hover:bg-[#DFF2FF] hover:text-[#0369A1]"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                )}

              {/* Typing Indicator */}
              {isLoading && (
                <div className="flex items-end gap-2">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#0B1730] to-[#0369A1] font-display text-[11px] font-bold text-white">
                    Z
                  </div>
                  <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-slate-200 bg-white px-4 py-3 shadow-xs">
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#0369A1] [animation-delay:-0.3s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#F26522] [animation-delay:-0.15s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#C81E2B]" />
                  </div>
                </div>
              )}

              <div ref={bottomRef} />
            </div>

            {/* Sleek Unified Bottom Dock */}
            <div className="border-t border-slate-200 bg-white px-3.5 pt-2.5 pb-3">
              {/* Compact Quick Handoffs */}
              <div className="mb-2 flex items-center justify-between gap-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-800 transition hover:bg-[#25D366] hover:text-white"
                >
                  <FaWhatsapp className="text-xs" />
                  <span>WhatsApp Advisor</span>
                </a>

                <button
                  type="button"
                  onClick={handleBookConsultation}
                  className="inline-flex items-center gap-1.5 rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-[11px] font-bold text-[#EA580C] transition hover:bg-[#F26522] hover:text-white"
                >
                  <FaCalendarCheck className="text-[11px]" />
                  <span>Book Consultation</span>
                </button>
              </div>

              {/* Pill Input Bar */}
              <form
                onSubmit={handleFormSubmit}
                className="flex items-center gap-1.5 rounded-full border border-slate-300 bg-[#F8FAFC] p-1 pl-3.5 transition focus-within:border-[#0369A1] focus-within:bg-white focus-within:ring-2 focus-within:ring-sky-100"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={
                    isListening ? "Listening... speak now" : placeholderText
                  }
                  maxLength={500}
                  disabled={isLoading}
                  className="flex-1 bg-transparent py-1.5 text-xs text-slate-900 outline-none placeholder:text-slate-400 sm:text-[13px]"
                />

                {speechSupported && (
                  <button
                    type="button"
                    onClick={handleToggleVoice}
                    disabled={isLoading}
                    title={
                      isListening ? "Stop voice input" : "Speak your message"
                    }
                    aria-label={
                      isListening ? "Stop voice input" : "Speak your message"
                    }
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs transition ${
                      isListening
                        ? "animate-pulse bg-[#C81E2B] text-white"
                        : "text-slate-500 hover:bg-slate-200/70 hover:text-[#0369A1]"
                    }`}
                  >
                    {isListening ? <FaStop /> : <FaMicrophone />}
                  </button>
                )}

                <button
                  type="submit"
                  disabled={isLoading || !input.trim()}
                  aria-label="Send message"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-[#0369A1] to-[#0284C7] text-xs text-white shadow-xs transition hover:from-[#F26522] hover:to-[#EA580C] disabled:cursor-not-allowed disabled:opacity-45"
                >
                  <FaPaperPlane className="text-[11px]" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Page-Aware Floating Nudge Bubble */}
      <AnimatePresence>
        {!isOpen && showNudge && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            onClick={handleOpenChat}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") handleOpenChat();
            }}
            className="mb-2.5 flex max-w-[280px] cursor-pointer items-start gap-2.5 rounded-2xl rounded-bl-sm border border-sky-200 bg-white px-3.5 py-2.5 text-xs font-medium text-slate-800 shadow-[0_12px_32px_rgba(11,23,48,0.16)] transition hover:border-[#F26522]"
          >
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#0B1730] to-[#F26522] font-display text-[11px] font-extrabold text-white">
              Z
            </span>
            <span className="leading-snug">{nudgeText}</span>
            <button
              type="button"
              onClick={handleDismissNudge}
              aria-label="Dismiss chat prompt"
              className="ml-1 shrink-0 text-slate-400 transition hover:text-slate-700"
            >
              <FaTimes className="text-[11px]" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

     {/* Animated Floating Launcher Button */}
      <div className="relative">
        {/* Soft Expanding Sonar Ring (only when closed) */}
        {!isOpen && (
          <motion.span
            aria-hidden="true"
            animate={{
              scale: [1, 1.18, 1.24],
              opacity: [0.45, 0.15, 0],
            }}
            transition={{
              duration: 2.6,
              repeat: Infinity,
              ease: "easeOut",
            }}
            className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-r from-[#0369A1] via-[#0284C7] to-[#F26522]"
          />
        )}

        <motion.button
          type="button"
          onClick={() => (isOpen ? setIsOpen(false) : handleOpenChat())}
          aria-label={
            isOpen ? "Close Advisor Chat" : "Chat with Zara — Webhead Advisor"
          }
          animate={
            isOpen
              ? { y: 0, scale: 1 }
              : {
                  y: [0, -4, 0],
                }
          }
          transition={
            isOpen
              ? { duration: 0.2 }
              : {
                  duration: 3.2,
                  repeat: Infinity,
                  repeatDelay: 2.5,
                  ease: "easeInOut",
                }
          }
          whileHover={{ scale: 1.04, y: -2 }}
          whileTap={{ scale: 0.97 }}
          className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-gradient-to-r from-[#0B1730] via-[#0369A1] to-[#0284C7] px-4 py-3 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(11,23,48,0.36)] transition-colors duration-200 hover:from-[#F26522] hover:via-[#EA580C] hover:to-[#C81E2B] hover:shadow-[0_14px_34px_rgba(242,101,34,0.45)]"
        >
          {/* Periodic Diagonal Shimmer Sweep */}
          {!isOpen && (
            <motion.span
              aria-hidden="true"
              animate={{ x: ["-140%", "240%"] }}
              transition={{
                duration: 1.3,
                repeat: Infinity,
                repeatDelay: 3.8,
                ease: "easeInOut",
              }}
              className="pointer-events-none absolute inset-y-0 w-12 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent"
            />
          )}

          {/* Icon Badge with Subtle Wave + Live Green Dot */}
          <motion.span
            animate={
              isOpen
                ? { rotate: 0 }
                : { rotate: [0, -12, 12, -6, 0] }
            }
            transition={
              isOpen
                ? { duration: 0.2 }
                : {
                    duration: 0.9,
                    repeat: Infinity,
                    repeatDelay: 4.8,
                    ease: "easeInOut",
                  }
            }
            className="relative flex h-6 w-6 items-center justify-center rounded-full bg-white/15"
          >
            {isOpen ? (
              <FaTimes className="text-sm" />
            ) : (
              <FaComments className="text-sm" />
            )}
            {!isOpen && (
              <span className="absolute -right-0.5 -top-0.5 flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full border-2 border-[#0B1730] bg-emerald-400" />
              </span>
            )}
          </motion.span>

          <span className="relative z-10 hidden sm:inline">
            {isOpen ? "Close Chat" : `Chat with ${ADVISOR_NAME}`}
          </span>
        </motion.button>
      </div>
    </div>
  );
};

export default WebheadChatbot;