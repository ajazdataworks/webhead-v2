import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaArrowRight,
  FaBrain,
  FaCalendarCheck,
  FaCheckCircle,
  FaCheckDouble,
  FaChevronUp,
  FaComments,
  FaFlask,
  FaGraduationCap,
  FaMicrophone,
  FaMinus,
  FaPaperPlane,
  FaRedoAlt,
  FaShieldAlt,
  FaStop,
  FaTimes,
  FaWhatsapp,
} from "react-icons/fa";

const ADVISOR_NAME = "Zara";
const WHATSAPP_NUMBER = "919103554208"; // Digits-only for wa.me
const STORAGE_KEY = "webhead_zara_chat_state_v5";
const NUDGE_DISMISSED_KEY = "webhead_zara_nudge_dismissed_v1";

const CONVERSATION_STARTERS = [
  {
    id: "research",
    icon: "flask",
    shortLabel: "AI Research & Publications",
    tagline: "PhD / Master's • IEEE • Scopus • SCI",
    userPrompt:
      "I'm working on an AI research paper or thesis and want to see how Webhead can support me.",
    openingBubbles: [
      "You're in the right place — **Applied AI Research & Publications** is our flagship strength, from reproducible PyTorch experiments to IEEE, Scopus & SCI/SCIE manuscripts.",
      "Where are you right now in your research so we can shape the best path for you?",
    ],
    openingSuggestions: [
      "Choosing a PhD / Master's topic",
      "Need deep learning model & results",
      "Preparing IEEE / Scopus / SCI paper",
    ],
  },
  {
    id: "training",
    icon: "grad",
    shortLabel: "Webhead Academy Training",
    tagline: "AI/ML • Cloud • Cyber • Corporate & FDP",
    userPrompt:
      "I'd like to explore Webhead Academy's live training programs and upcoming cohorts.",
    openingBubbles: [
      "Smart move — over **10,000+ learners and professionals** have leveled up through our live, lab-driven programs in AI/ML, GenAI, Cloud, Cybersecurity & Full Stack.",
      "Are you upskilling for your own career, training a corporate team, or planning a university FDP?",
    ],
    openingSuggestions: [
      "Upskilling for my own career",
      "Corporate team training",
      "University workshop or FDP",
    ],
  },
  {
    id: "enterprise",
    icon: "brain",
    shortLabel: "Enterprise AI & Cloud",
    tagline: "Custom LLMs • RAG • ERP/CRM • DevOps",
    userPrompt:
      "We're exploring an enterprise AI, automation, or cloud software project.",
    openingBubbles: [
      "Love diving into real builds — our team ships production **LLMs, RAG pipelines, custom ERP/CRM platforms, and Cloud/Security architectures** built to scale.",
      "What's the main workflow or product you're looking to build or modernize first?",
    ],
    openingSuggestions: [
      "Custom AI / LLM automation",
      "Web / ERP / CRM platform",
      "Cloud migration & security",
    ],
  },
  {
    id: "ip-events",
    icon: "shield",
    shortLabel: "Patents, IP & Academic Events",
    tagline: "Patent Filing • Conferences • Seminars",
    userPrompt:
      "I want to discuss patent/copyright drafting or organizing a workshop or conference.",
    openingBubbles: [
      "Glad you reached out — we help innovators with **technical patent & copyright drafting** and co-host high-impact **conferences, FDPs, workshops & webinars**.",
      "Which one is on your radar right now — protecting an invention or planning an academic event?",
    ],
    openingSuggestions: [
      "Patent or copyright drafting",
      "Organize a university workshop",
      "Co-host a conference / webinar",
    ],
  },
];

const ROUTE_LABELS = {
  "/research": "Explore AI Research Tracks",
  "/training": "Browse Academy Programs",
  "/solutions": "View Enterprise Solutions",
  "/industries": "See Industries We Serve",
  "/contact": "Open Contact Page",
};

const ROUTE_NUDGES = {
  "/": "Hi! I'm Zara. Tell me what you're building or researching — let's map out your next step →",
  "/research":
    "Working on a PhD/Master's paper or IEEE/Scopus publication? Let's sketch your roadmap →",
  "/training":
    "Not sure which AI, Cloud, or Cyber cohort fits your goals? Tell Zara what you're aiming for →",
  "/solutions":
    "Planning an AI, Cloud, or custom software build? Walk Zara through your idea →",
  "/industries":
    "Want ideas tailored to your exact industry? Chat with Zara →",
  "/contact":
    "Prefer a quick 2-minute chat before filling out a form? Talk to Zara →",
};

function getStarterIcon(key) {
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
  return "Senior Advisor Desk";
}

function createWelcomeMessage() {
  return {
    id: "welcome",
    sender: "bot",
    isWelcomeCard: true,
    time: getTimeLabel(),
    text: `${getTimeGreeting()}! I'm **${ADVISOR_NAME}**, Senior Advisor at **Webhead Technologies**. Pick a track below — or just tell me in your own words what you're working on, and we'll shape your next step together.`,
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

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const WebheadChatbot = () => {
  const location = useLocation();
  const saved = useRef(loadSavedState()).current;

  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [showNudge, setShowNudge] = useState(false);
  const [visitorName, setVisitorName] = useState(saved?.visitorName || "");
  const [visitorRegion, setVisitorRegion] = useState(
    saved?.visitorRegion || ""
  );
  const [selectedTopic, setSelectedTopic] = useState(
    saved?.selectedTopic || ""
  );
  const [leadSummary, setLeadSummary] = useState(saved?.leadSummary || "");
  const [messages, setMessages] = useState(
    () => saved?.messages || [createWelcomeMessage()]
  );
  const [suggestions, setSuggestions] = useState(saved?.suggestions || []);
  const [userTurnCount, setUserTurnCount] = useState(
    saved?.userTurnCount || 0
  );
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);

  const bottomRef = useRef(null);
  const recognitionRef = useRef(null);
  const runIdRef = useRef(0);

  const speechSupported =
    typeof window !== "undefined" &&
    Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);

  const hasStarted = messages.length > 1;
  const isExpanded = isOpen && !isMinimized;

  // Compute WhatsApp handoff URL cleanly before callbacks reference it
  const deskLabel = getDeskLabel(visitorRegion);
  const recentUserNotes = messages
    .filter((m) => m.sender === "user")
    .slice(-2)
    .map((m) => m.text)
    .join(" | ");

  const waPrefillLines = [
    `Hi Webhead Technologies Team,`,
    visitorName ? `Name: ${visitorName}` : null,
    visitorRegion ? `Region: ${visitorRegion}` : null,
    selectedTopic ? `Focus Area: ${selectedTopic}` : null,
    leadSummary
      ? `Summary from Zara: ${leadSummary}`
      : recentUserNotes
      ? `What I'm looking for: ${recentUserNotes}`
      : null,
    `I'd like to continue this conversation with a senior advisor on WhatsApp.`,
  ]
    .filter(Boolean)
    .join("\n");

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    waPrefillLines
  )}`;

  // Persist conversation across route changes
  useEffect(() => {
    try {
      sessionStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          visitorName,
          visitorRegion,
          selectedTopic,
          leadSummary,
          messages: messages.slice(-36),
          suggestions,
          userTurnCount,
        })
      );
    } catch {
      // ignore storage quota errors
    }
  }, [
    visitorName,
    visitorRegion,
    selectedTopic,
    leadSummary,
    messages,
    suggestions,
    userTurnCount,
  ]);

  // Page-aware proactive nudge bubble (only when completely closed)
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
    }, 6500);

    return () => clearTimeout(timer);
  }, [location.pathname, isOpen]);

  // Smooth auto-scroll to newest bubble when expanded
  useEffect(() => {
    if (isExpanded) {
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, suggestions, isLoading, isExpanded]);

  // Minimize on Escape when expanded
  useEffect(() => {
    if (!isExpanded) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setIsMinimized(true);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isExpanded]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      runIdRef.current += 1;
      recognitionRef.current?.stop?.();
    };
  }, []);

  const deliverBubbles = async (
    bubbles,
    {
      nextSuggestions = [],
      miniRoadmap = [],
      showWhatsAppPrompt = false,
      handoffHeadline = "",
      routeCard = null,
    } = {},
    activeRunId
  ) => {
    const cleanBubbles = (bubbles || []).filter(Boolean);

    for (let i = 0; i < cleanBubbles.length; i += 1) {
      const bubbleText = cleanBubbles[i];
      const delayMs =
        i === 0
          ? Math.min(720, Math.max(380, bubbleText.length * 6))
          : Math.min(1250, Math.max(650, bubbleText.length * 11));

      await wait(delayMs);
      if (runIdRef.current !== activeRunId) return;

      const isLast = i === cleanBubbles.length - 1;
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}-${i}-${Math.random()}`,
          sender: "bot",
          text: bubbleText,
          time: isLast ? getTimeLabel() : "",
          isGroupTail: isLast,
          miniRoadmap: isLast ? miniRoadmap : [],
          showWhatsAppPrompt: isLast && showWhatsAppPrompt,
          handoffHeadline: isLast ? handoffHeadline : "",
          routeCard: isLast ? routeCard : null,
        },
      ]);
    }

    if (runIdRef.current === activeRunId) {
      setSuggestions(nextSuggestions);
      setIsLoading(false);
    }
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
    setIsMinimized(false);
  };

  const handleMinimizeChat = () => {
    setIsMinimized(true);
  };

  const handleCloseChat = () => {
    setIsOpen(false);
    setIsMinimized(false);
  };

  // Turn 1: Visitor taps one of the 4 goal cards
  const handleStarterSelect = async (starter) => {
    if (isLoading) return;

    const currentRun = ++runIdRef.current;
    setSelectedTopic(starter.shortLabel);
    setSuggestions([]);
    setUserTurnCount((c) => c + 1);
    setIsLoading(true);

    setMessages((prev) => [
      ...prev,
      {
        id: `user-${Date.now()}`,
        sender: "user",
        text: starter.userPrompt,
        time: getTimeLabel(),
        seen: true,
      },
    ]);

    await deliverBubbles(
      starter.openingBubbles,
      {
        nextSuggestions: starter.openingSuggestions,
        showWhatsAppPrompt: false,
      },
      currentRun
    );
  };

  // Free-flowing AI conversation turn
  const sendMessage = async (rawText) => {
    const text = rawText.trim();
    if (!text || isLoading) return;

    if (/^connect( me)? on whatsapp$/i.test(text)) {
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
      return;
    }

    const currentRun = ++runIdRef.current;
    const nextTurnCount = userTurnCount + 1;

    const userMsg = {
      id: `user-${Date.now()}`,
      sender: "user",
      text,
      time: getTimeLabel(),
      seen: true,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setSuggestions([]);
    setInput("");
    setUserTurnCount(nextTurnCount);
    setIsLoading(true);

    try {
      const historyForApi = nextMessages
        .filter((m) => !m.isWelcomeCard)
        .map(({ sender, text: msgText }) => ({ sender, text: msgText }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: historyForApi,
          visitor: {
            name: visitorName,
            region: visitorRegion,
            interest: selectedTopic,
            page: location.pathname,
            turnCount: nextTurnCount,
          },
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (runIdRef.current !== currentRun) return;

      if (data?.detectedName && !visitorName) {
        setVisitorName(data.detectedName);
      }
      if (data?.detectedRegion && !visitorRegion) {
        setVisitorRegion(data.detectedRegion);
      }
      if (data?.leadSummary) {
        setLeadSummary(data.leadSummary);
      }

      const bubbles =
        Array.isArray(data?.bubbles) && data.bubbles.length > 0
          ? data.bubbles
          : [
              data?.reply ||
                "That sounds promising — tell me a bit more about your timeline or target outcome, and I'll help you shape the next step!",
            ];

      const explicitIntent =
        /(price|pricing|cost|fee|quote|call|whatsapp|syllabus|brochure|proposal|schedule|book|start|enroll)/i.test(
          text
        );
      const shouldShowHandoff =
        Boolean(data?.readyForHandoff) ||
        explicitIntent ||
        nextTurnCount >= 4;

      const miniRoadmap = Array.isArray(data?.miniRoadmap)
        ? data.miniRoadmap.filter(Boolean).slice(0, 3)
        : [];

      const routeCard =
        data?.suggestedRoute && ROUTE_LABELS[data.suggestedRoute]
          ? {
              to: data.suggestedRoute,
              label: ROUTE_LABELS[data.suggestedRoute],
            }
          : null;

      await deliverBubbles(
        bubbles,
        {
          nextSuggestions: Array.isArray(data?.suggestions)
            ? data.suggestions
            : [],
          miniRoadmap,
          showWhatsAppPrompt: shouldShowHandoff,
          handoffHeadline: data?.handoffHeadline || "",
          routeCard,
        },
        currentRun
      );
    } catch {
      if (runIdRef.current !== currentRun) return;
      await deliverBubbles(
        [
          `I'd love to keep this moving for you${
            visitorName ? `, ${visitorName}` : ""
          } — tap WhatsApp below and our ${deskLabel} will pick up right where we left off!`,
        ],
        {
          nextSuggestions: [],
          showWhatsAppPrompt: true,
          handoffHeadline: "Continue Directly With Our Senior Advisor",
        },
        currentRun
      );
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    sendMessage(input);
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
    runIdRef.current += 1;
    setVisitorName("");
    setVisitorRegion("");
    setSelectedTopic("");
    setLeadSummary("");
    setSuggestions([]);
    setUserTurnCount(0);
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
    setIsMinimized(true);
    setTimeout(() => {
      window.dispatchEvent(new Event("open-consultation"));
    }, 100);
  };

  const nudgeText =
    ROUTE_NUDGES[location.pathname] ||
    "Hi! I'm Zara. Tell me what you're building or researching — let's chat →";

  const headerSubtitle = isLoading
    ? `${ADVISOR_NAME} is typing...`
    : visitorName
    ? `Chatting with ${visitorName}${visitorRegion ? ` • ${visitorRegion}` : ""}`
    : "Webhead Technologies";

  return (
    <div className="fixed bottom-5 right-5 z-[140] flex flex-col items-end">
      {/* Expanded Chat Dialog */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="mb-3 flex h-[575px] max-h-[82vh] w-[calc(100vw-2.5rem)] max-w-[410px] flex-col overflow-hidden rounded-[26px] border border-[#C9B9A6] bg-white shadow-[0_24px_70px_rgba(11,23,48,0.28)]"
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

              <div className="relative z-10 flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#F26522] to-[#C81E2B] font-display text-base font-extrabold text-white shadow-md ring-2 ring-white/20">
                    Z
                    <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-[#0B1730] bg-emerald-400" />
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="font-display text-sm font-bold tracking-tight text-white">
                        {ADVISOR_NAME}
                      </h3>
                      <span className="rounded-full bg-white/15 px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-[0.12em] text-sky-200">
                        Senior Advisor
                      </span>
                    </div>
                    <p
                      className={`mt-0.5 truncate text-[11px] font-medium ${
                        isLoading
                          ? "animate-pulse text-emerald-300"
                          : "text-sky-100/85"
                      }`}
                    >
                      {headerSubtitle}
                    </p>
                  </div>
                </div>

                {/* Header Controls: Reset, Minimize, Close */}
                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    onClick={handleReset}
                    title="Start fresh conversation"
                    aria-label="Start fresh conversation"
                    className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/10 text-xs text-sky-100 transition hover:bg-white/20 hover:text-white"
                  >
                    <FaRedoAlt />
                  </button>
                  <button
                    type="button"
                    onClick={handleMinimizeChat}
                    title="Minimize chat"
                    aria-label="Minimize chat"
                    className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/10 text-xs text-sky-100 transition hover:bg-white/20 hover:text-white"
                  >
                    <FaMinus />
                  </button>
                  <button
                    type="button"
                    onClick={handleCloseChat}
                    title="Close chat"
                    aria-label="Close chat"
                    className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/10 text-sm text-sky-100 transition hover:bg-[#F26522] hover:text-white"
                  >
                    <FaTimes />
                  </button>
                </div>
              </div>
            </div>

            {/* Messages Canvas */}
            <div className="flex-1 space-y-2.5 overflow-y-auto bg-gradient-to-b from-[#F7F4F0] to-[#EFE9E1]/80 px-4 py-4">
              {messages.map((msg, idx) => {
                const isUser = msg.sender === "user";
                const nextMsg = messages[idx + 1];
                const isGroupedBot =
                  !isUser &&
                  !msg.isWelcomeCard &&
                  nextMsg &&
                  nextMsg.sender === "bot" &&
                  !nextMsg.isWelcomeCard;
                const showBotAvatar = !isUser && !isGroupedBot;

                if (msg.isWelcomeCard) {
                  return (
                    <div
                      key={msg.id}
                      className="overflow-hidden rounded-2xl border border-[#D9CBB9] bg-white shadow-sm"
                    >
                      <div className="border-b border-slate-100 bg-gradient-to-r from-[#F4FAFF] to-[#FFF7F2] px-4 py-2">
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

                      <div className="p-3.5">
                        <p className="text-[13px] leading-relaxed text-slate-700">
                          {renderFormattedText(msg.text)}
                        </p>
                      </div>
                    </div>
                  );
                }

                return (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.18, ease: "easeOut" }}
                    className="space-y-2"
                  >
                    <div
                      className={`flex items-end gap-2 ${
                        isUser ? "justify-end" : "justify-start"
                      }`}
                    >
                      {!isUser && (
                        <div className="w-7 shrink-0">
                          {showBotAvatar && (
                            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-[#0B1730] to-[#0369A1] font-display text-[11px] font-bold text-white shadow-xs">
                              Z
                            </div>
                          )}
                        </div>
                      )}

                      <div className="max-w-[84%]">
                        <div
                          className={`whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed shadow-xs ${
                            isUser
                              ? "rounded-br-sm bg-gradient-to-r from-[#0369A1] to-[#0284C7] text-white"
                              : "rounded-bl-sm border border-[#E2D6C8] bg-white text-slate-700"
                          }`}
                        >
                          {isUser ? msg.text : renderFormattedText(msg.text)}
                        </div>

                        {msg.time && (
                          <div
                            className={`mt-1 flex items-center gap-1 text-[10px] font-medium text-slate-400 ${
                              isUser ? "justify-end" : "justify-start"
                            }`}
                          >
                            <span>{msg.time}</span>
                            {isUser && msg.seen && (
                              <FaCheckDouble className="text-[9px] text-[#0369A1]" />
                            )}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Tailored Mini-Roadmap Card */}
                    {Array.isArray(msg.miniRoadmap) &&
                      msg.miniRoadmap.length > 0 && (
                        <div className="ml-9 overflow-hidden rounded-2xl border border-sky-200 bg-white shadow-xs">
                          <div className="border-b border-sky-100 bg-gradient-to-r from-[#F4FAFF] to-[#FFF7F2] px-3.5 py-2">
                            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#0369A1]">
                              Your Tailored Next Steps
                            </p>
                          </div>
                          <ul className="space-y-1.5 px-3.5 py-2.5">
                            {msg.miniRoadmap.map((stepText, sIdx) => (
                              <li
                                key={`${msg.id}-step-${sIdx}`}
                                className="flex items-start gap-2 text-[12px] leading-snug text-slate-700"
                              >
                                <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#F26522] text-[9.5px] font-bold text-white">
                                  {sIdx + 1}
                                </span>
                                <span>{stepText}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                    {/* Optional Contextual Route Link */}
                    {msg.routeCard && (
                      <div className="ml-9">
                        <Link
                          to={msg.routeCard.to}
                          onClick={handleMinimizeChat}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-sky-200 bg-white px-3 py-1.5 text-[11.5px] font-bold text-[#0369A1] shadow-2xs transition hover:border-[#F26522] hover:text-[#F26522]"
                        >
                          <span>{msg.routeCard.label}</span>
                          <FaArrowRight className="text-[10px]" />
                        </Link>
                      </div>
                    )}

                    {/* Earned, Context-Rich WhatsApp Handoff Card */}
                    {msg.showWhatsAppPrompt && (
                      <div className="ml-9 rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 via-white to-teal-50 p-3 shadow-xs">
                        <p className="text-[11.5px] font-bold text-emerald-950">
                          {msg.handoffHeadline ||
                            `Ready to turn this into action${
                              visitorName ? `, ${visitorName}` : ""
                            }?`}
                        </p>
                        <p className="mt-0.5 text-[11px] leading-snug text-emerald-800">
                          Your brief is already pre-filled for our {deskLabel} —
                          continue 1-on-1 on WhatsApp without repeating a word.
                        </p>
                        <div className="mt-2 flex flex-wrap items-center gap-2">
                          <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-3.5 py-1.5 text-[11px] font-bold text-white shadow-xs transition hover:bg-[#1EBE5D]"
                          >
                            <FaWhatsapp className="text-sm" />
                            <span>Continue on WhatsApp</span>
                          </a>
                          <button
                            type="button"
                            onClick={handleBookConsultation}
                            className="inline-flex items-center gap-1 rounded-full border border-orange-300 bg-white px-3 py-1.5 text-[11px] font-bold text-[#EA580C] transition hover:bg-[#F26522] hover:text-white"
                          >
                            <FaCalendarCheck className="text-[10px]" />
                            <span>Book Call</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </motion.div>
                );
              })}

              {/* Turn 1: Visitor-Led Topic Cards */}
              {!hasStarted && !isLoading && (
                <div className="grid grid-cols-1 gap-2 pt-1">
                  {CONVERSATION_STARTERS.map((item) => {
                    const Icon = getStarterIcon(item.icon);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleStarterSelect(item)}
                        className="group flex items-center gap-3 rounded-xl border border-[#DFD3C5] bg-white px-3 py-2.5 text-left shadow-2xs transition hover:-translate-y-0.5 hover:border-[#F26522] hover:bg-orange-50/40"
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

              {/* Dynamic Turn-by-Turn Quick-Reply Pills */}
              {hasStarted && !isLoading && suggestions.length > 0 && (
                <div className="ml-9 flex flex-wrap gap-1.5 pt-0.5">
                  {suggestions.map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => sendMessage(chip)}
                      className="rounded-full border border-sky-200 bg-white px-3 py-1.5 text-left text-[11.5px] font-semibold text-[#0369A1] shadow-2xs transition hover:border-[#F26522] hover:bg-orange-50 hover:text-[#F26522]"
                    >
                      {chip}
                    </button>
                  ))}
                </div>
              )}

              {/* Live Typing Dots */}
              {isLoading && (
                <div className="flex items-end gap-2">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#0B1730] to-[#0369A1] font-display text-[11px] font-bold text-white">
                    Z
                  </div>
                  <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-[#E2D6C8] bg-white px-4 py-3 shadow-xs">
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#0369A1] [animation-delay:-0.3s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#F26522] [animation-delay:-0.15s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#C81E2B]" />
                  </div>
                </div>
              )}

              <div ref={bottomRef} />
            </div>

            {/* Unified Bottom Dock */}
            <div className="border-t border-[#E2D6C8] bg-white px-3.5 pt-2.5 pb-3">
              {/* Compact Direct Actions */}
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
                className="flex items-center gap-1.5 rounded-full border border-[#D4C6B6] bg-[#FAF8F5] p-1 pl-3.5 transition focus-within:border-[#0369A1] focus-within:bg-white focus-within:ring-2 focus-within:ring-sky-100"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={
                    isListening
                      ? "Listening... speak now"
                      : hasStarted
                      ? `Reply to ${ADVISOR_NAME}...`
                      : "Tell Zara what you're working on..."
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

      {/* Minimized Compact Dock Bar */}
      <AnimatePresence>
        {isOpen && isMinimized && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="flex items-center gap-2.5 rounded-2xl border border-sky-400/30 bg-gradient-to-r from-[#0B1730] via-[#0F274A] to-[#0369A1] py-2 pl-2.5 pr-2 text-white shadow-[0_14px_36px_rgba(11,23,48,0.34)]"
          >
            <button
              type="button"
              onClick={handleOpenChat}
              className="flex items-center gap-2.5 text-left"
              aria-label="Restore chat with Zara"
            >
              <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#F26522] to-[#C81E2B] font-display text-sm font-extrabold text-white shadow-xs">
                Z
                <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#0B1730] bg-emerald-400" />
              </div>

              <div className="pr-1">
                <p className="font-display text-xs font-bold leading-tight text-white">
                  {ADVISOR_NAME} • Minimized
                </p>
                <p className="mt-0.5 text-[10.5px] font-medium text-sky-200">
                  {isLoading
                    ? `${ADVISOR_NAME} is typing...`
                    : "Click to resume chat"}
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={handleOpenChat}
              title="Expand chat"
              aria-label="Expand chat"
              className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/15 text-xs text-white transition hover:bg-white/25"
            >
              <FaChevronUp />
            </button>

            <button
              type="button"
              onClick={handleCloseChat}
              title="Close chat"
              aria-label="Close chat"
              className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/10 text-xs text-sky-100 transition hover:bg-[#F26522] hover:text-white"
            >
              <FaTimes />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Page-Aware Floating Nudge Bubble (Bottom-Right Tail) */}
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
            className="mb-2.5 flex max-w-[285px] cursor-pointer items-start gap-2.5 rounded-2xl rounded-br-sm border border-[#D4C6B6] bg-white px-3.5 py-2.5 text-xs font-medium text-slate-800 shadow-[0_12px_32px_rgba(11,23,48,0.16)] transition hover:border-[#F26522]"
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

      {/* Animated Floating Launcher Button (Hidden while minimized bar is active) */}
      {!isMinimized && (
        <div className="relative">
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
            onClick={() => (isOpen ? handleCloseChat() : handleOpenChat())}
            aria-label={
              isOpen ? "Close Advisor Chat" : "Chat with Zara — Webhead Advisor"
            }
            animate={isOpen ? { y: 0, scale: 1 } : { y: [0, -4, 0] }}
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

            <motion.span
              animate={
                isOpen ? { rotate: 0 } : { rotate: [0, -12, 12, -6, 0] }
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
      )}
    </div>
  );
};

export default WebheadChatbot;