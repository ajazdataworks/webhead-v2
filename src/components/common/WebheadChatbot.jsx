import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaArrowRight,
  FaCalendarCheck,
  FaComments,
  FaMicrophone,
  FaPaperPlane,
  FaRedoAlt,
  FaStop,
  FaTimes,
  FaWhatsapp,
} from "react-icons/fa";

const ADVISOR_NAME = "Zara";
const WHATSAPP_NUMBER = "919103554208"; // Digits-only for wa.me
const STORAGE_KEY = "webhead_zara_chat_state_v2";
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
    label: "PhD / Master's AI Research & Publications",
    shortLabel: "AI Research & Publications",
    route: "/research",
    routeCta: "Explore AI Research & Publication Tracks",
    followUps: [
      "How do you support IEEE / Scopus / SCI papers?",
      "Can you help with my custom domain dataset & model?",
      "What is the typical timeline for a research paper?",
    ],
  },
  {
    id: "training",
    label: "Webhead Academy Training Programs",
    shortLabel: "Training & Bootcamps",
    route: "/training",
    routeCta: "Browse Webhead Academy Programs",
    followUps: [
      "Which AI, Cloud & Cyber Security cohorts are open?",
      "Do you offer corporate or faculty (FDP) training?",
      "Are live labs and certifications included?",
    ],
  },
  {
    id: "enterprise",
    label: "Enterprise AI, Software & Cloud Solutions",
    shortLabel: "Enterprise AI & Software",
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
    label: "Patent, Copyright & Workshops / Conferences",
    shortLabel: "Patents & Academic Events",
    route: "/contact",
    routeCta: "Connect With Our IP & Events Desk",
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

function getTimeGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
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

function buildTailoredIntro(name, region, interestObj) {
  const bucket = getRegionBucket(region);

  const regionalProof = {
    india:
      "With our dedicated offices in Hyderabad and Srinagar, we have a strong track record supporting scholars, universities, and enterprises across India with seamless IST mentorship and on-ground coordination.",
    gcc: "Through our dedicated Qatar & GCC desk, we actively partner with scholars, universities, and enterprise leaders across Qatar, the UAE, Saudi Arabia, and the Gulf with globally benchmarked delivery.",
    global: `For clients and researchers in ${region}, our senior team provides flexible 1-on-1 remote collaboration across time zones with international engineering and publication standards.`,
  }[bucket];

  const domainBrief = {
    research:
      "Applied AI Research & Publications is our flagship division. We partner with PhD scholars and Master's researchers across any domain—backed by proven deep learning work in LULC & Remote Sensing, Plant Disease & Agri-AI, Biomedical & Cross-Domain AI, and Geoscience—delivering reproducible Python/PyTorch models, ablation studies, and IEEE, Scopus, SCI/SCIE, Springer & Elsevier manuscript readiness.",
    training:
      "Webhead Academy has trained 10,000+ learners and corporate professionals through live instructor-led online, hybrid, and corporate programs in AI/ML, GenAI, Cloud (AWS, Microsoft, Google Cloud), Cybersecurity, Data Analytics/Power BI, and Full Stack Engineering—complete with hands-on labs and industry certifications.",
    enterprise:
      "Our Enterprise Engineering team designs production-ready AI & Intelligent Automation (LLMs, RAG, Computer Vision), scalable ERP/CRM/web platforms, Cloud & DevOps migrations, and Zero-Trust Cybersecurity for high-growth organizations.",
    "ip-events":
      "We help innovators and universities protect intellectual property through technical patent & copyright drafting support, and we co-host high-impact Conferences, Faculty Development Programs (FDPs), Workshops, Seminars, and Webinars.",
  }[interestObj.id];

  return `Excellent choice, **${name}**! Here is how Webhead Technologies excels in **${interestObj.shortLabel}**:\n\n• **Our Proficiency:** ${domainBrief}\n\n• **For ${region}:** ${regionalProof}\n\nAsk me any specific question below (or pick a quick question)—and whenever you're ready for a tailored roadmap or direct call, our WhatsApp advisor is one tap away!`;
}

function createWelcomeMessage() {
  return {
    id: "welcome",
    sender: "bot",
    text: `${getTimeGreeting()}! 👋 I'm **${ADVISOR_NAME}**, Senior Advisor at **Webhead Technologies**.\n\nI'd love to guide you personally on AI Research & Publications, Training Programs, or Enterprise Solutions. May I know your good name?`,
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
        <strong key={idx} className="font-semibold">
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

  // Persist conversation across route changes in sessionStorage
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
      // Ignore storage quota errors
    }
  }, [step, visitorName, visitorRegion, selectedInterest, messages, qaCount]);

  // Page-aware proactive nudge bubble (appears after 7s if chat is closed)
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

  // Auto-scroll to latest message
  useEffect(() => {
    if (isOpen) {
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isLoading, isOpen, step]);

  // Close on Escape
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  // Cleanup timers & speech recognition on unmount
  useEffect(() => {
    return () => {
      clearTimeout(typingTimerRef.current);
      recognitionRef.current?.stop?.();
    };
  }, []);

  const appendMessage = (sender, text, extra = {}) => {
    setMessages((prev) => [
      ...prev,
      { id: `${sender}-${Date.now()}-${Math.random()}`, sender, text, ...extra },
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
      `Pleasure to meet you, **${formattedName}**! 😊\n\nWhich country or region are you connecting from? This helps me tailor our regional track record and advisor desk for you.`,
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
      `Thank you, **${visitorName}**! We proudly work with clients and scholars across **${region}**.\n\nWhich area are you most interested in today? Select one below:`,
      {},
      "ask_interest"
    );
  };

  const handleInterestSelect = (interestObj) => {
    setSelectedInterest(interestObj);
    appendMessage("user", interestObj.label);
    replyWithPacing(
      buildTailoredIntro(visitorName, visitorRegion, interestObj),
      {
        routeCard: interestObj.route
          ? { to: interestObj.route, label: interestObj.routeCta }
          : null,
      },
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
        `${visitorName}, I'd love to give you a tailored answer directly—tap the WhatsApp button below to speak with our specialist right now!`;

      setQaCount((c) => c + 1);
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          sender: "bot",
          text: botText,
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
        label: val,
        shortLabel: val,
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
      ? "Type your name (e.g., Dr. Ahmed / Priya)..."
      : step === "ask_region"
      ? "Type your country or select above..."
      : step === "ask_interest"
      ? "Choose an interest above or type yours..."
      : `Ask ${ADVISOR_NAME} anything, ${visitorName}...`;

  return (
    <div className="fixed bottom-5 left-5 z-[140] flex flex-col items-start">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="mb-3 flex h-[550px] max-h-[82vh] w-[calc(100vw-2.5rem)] max-w-[400px] flex-col overflow-hidden rounded-3xl border-2 border-slate-300 bg-white shadow-[0_22px_60px_rgba(15,23,42,0.24)]"
            role="dialog"
            aria-label="Zara — Webhead Senior Advisor"
          >
            {/* Tri-Color Brand Bar */}
            <div
              aria-hidden="true"
              className="h-1.5 w-full shrink-0 bg-gradient-to-r from-[#0369A1] via-[#F26522] to-[#C81E2B]"
            />

            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-200 bg-gradient-to-r from-[#F4FAFF] to-[#FFF7F2] px-4 py-3">
              <div className="flex items-center gap-2.5">
                <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#0369A1] via-[#0284C7] to-[#F26522] font-display text-sm font-extrabold text-white shadow-sm">
                  Z
                  <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-500" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold text-slate-900">
                    {ADVISOR_NAME} • Webhead Advisor
                  </h3>
                  <p className="text-[11px] font-medium text-emerald-700">
                    {visitorName
                      ? `Assisting ${visitorName}${
                          visitorRegion ? ` (${visitorRegion})` : ""
                        }`
                      : "Online • Research, Training & Enterprise"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleReset}
                  title="Start new conversation"
                  aria-label="Start new conversation"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-xs text-slate-600 transition hover:border-[#0369A1] hover:text-[#0369A1]"
                >
                  <FaRedoAlt />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  title="Close chat"
                  aria-label="Close chat"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-sm text-slate-600 transition hover:border-[#F26522] hover:text-[#F26522]"
                >
                  <FaTimes />
                </button>
              </div>
            </div>

            {/* Subtle Onboarding Progress Bar (Steps 1–3) */}
            {stepNumber <= 3 && (
              <div className="flex items-center justify-between border-b border-slate-200/80 bg-white px-4 py-1.5 text-[10.5px] font-semibold text-slate-500">
                <span>Quick Personalization • Step {stepNumber} of 3</span>
                <div className="flex items-center gap-1">
                  {[1, 2, 3].map((n) => (
                    <span
                      key={n}
                      className={`h-1.5 rounded-full transition-all ${
                        n <= stepNumber
                          ? "w-5 bg-[#F26522]"
                          : "w-2 bg-slate-200"
                      }`}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Messages Area */}
            <div className="flex-1 space-y-3 overflow-y-auto bg-[#F8FAFC] px-4 py-4">
              {messages.map((msg) => {
                const isUser = msg.sender === "user";
                return (
                  <div key={msg.id} className="space-y-2">
                    <div
                      className={`flex ${
                        isUser ? "justify-end" : "justify-start"
                      }`}
                    >
                      <div
                        className={`max-w-[88%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed shadow-2xs ${
                          isUser
                            ? "rounded-br-sm bg-gradient-to-r from-[#0369A1] to-[#0284C7] text-white"
                            : "rounded-bl-sm border border-slate-200 bg-white text-slate-800"
                        }`}
                      >
                        {renderFormattedText(msg.text)}
                      </div>
                    </div>

                    {/* In-Chat Page Navigation Card */}
                    {msg.routeCard && (
                      <Link
                        to={msg.routeCard.to}
                        onClick={() => setIsOpen(false)}
                        className="ml-1 inline-flex items-center gap-2 rounded-xl border border-sky-200 bg-[#DFF2FF]/70 px-3.5 py-2 text-xs font-bold text-[#0369A1] transition hover:border-[#F26522] hover:bg-orange-50 hover:text-[#F26522]"
                      >
                        <span>{msg.routeCard.label}</span>
                        <FaArrowRight className="text-[10px]" />
                      </Link>
                    )}

                    {/* Motivating WhatsApp Call/Chat Card after Q&A replies */}
                    {msg.showWhatsAppPrompt && (
                      <div className="ml-1 max-w-[90%] rounded-2xl border border-emerald-200 bg-gradient-to-r from-emerald-50 to-teal-50 p-3 shadow-2xs">
                        <p className="text-[11.5px] font-semibold text-emerald-950">
                          Ready for a personalized plan, {visitorName}?
                        </p>
                        <p className="mt-0.5 text-[11px] text-emerald-800">
                          Connect directly with our {deskLabel} on WhatsApp for
                          a quick call or chat with your details pre-filled.
                        </p>
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-3.5 py-1.5 text-[11.5px] font-bold text-white shadow-xs transition hover:bg-[#1EBE5D]"
                        >
                          <FaWhatsapp className="text-sm" />
                          <span>Call / Chat on WhatsApp Now</span>
                        </a>
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Step 2: Region Quick-Select Chips */}
              {step === "ask_region" && !isLoading && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {REGION_OPTIONS.map((region) => (
                    <button
                      key={region}
                      type="button"
                      onClick={() => handleRegionSelect(region)}
                      className="rounded-full border border-sky-200 bg-[#DFF2FF]/80 px-3 py-1.5 text-[11.5px] font-semibold text-[#0369A1] transition hover:border-[#F26522] hover:bg-orange-50 hover:text-[#F26522]"
                    >
                      {region}
                    </button>
                  ))}
                </div>
              )}

              {/* Step 3: Interest Choice Buttons */}
              {step === "ask_interest" && !isLoading && (
                <div className="grid grid-cols-1 gap-2 pt-1">
                  {INTEREST_OPTIONS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleInterestSelect(item)}
                      className="flex items-center justify-between rounded-xl border border-sky-200 bg-white px-3.5 py-2.5 text-left text-xs font-semibold text-slate-800 shadow-2xs transition hover:border-[#F26522] hover:bg-orange-50/60 hover:text-[#F26522]"
                    >
                      <span>{item.label}</span>
                      <span className="text-[11px] font-bold text-[#0369A1]">
                        →
                      </span>
                    </button>
                  ))}
                </div>
              )}

              {/* Step 4: Follow-Up Q&A Chips */}
              {step === "chat" &&
                qaCount === 0 &&
                !isLoading &&
                selectedInterest?.followUps?.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {selectedInterest.followUps.map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => sendLiveQuestion(q)}
                        className="rounded-full border border-orange-200 bg-orange-50/80 px-3 py-1.5 text-left text-[11px] font-semibold text-[#C81E2B] transition hover:border-[#0369A1] hover:bg-[#DFF2FF] hover:text-[#0369A1]"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                )}

              {/* Typing Indicator */}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-slate-200 bg-white px-4 py-3 shadow-2xs">
                    <span className="h-2 w-2 animate-bounce rounded-full bg-[#0369A1] [animation-delay:-0.3s]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-[#F26522] [animation-delay:-0.15s]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-[#C81E2B]" />
                  </div>
                </div>
              )}

              <div ref={bottomRef} />
            </div>

            {/* Persistent Handoff Bar (WhatsApp + Consultation) */}
            <div className="flex items-center gap-2 border-t border-slate-200 bg-white px-3 py-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#25D366] px-3 py-1.5 text-[11.5px] font-bold text-white shadow-2xs transition hover:bg-[#1EBE5D]"
              >
                <FaWhatsapp className="text-sm" />
                <span>WhatsApp Advisor</span>
              </a>

              <button
                type="button"
                onClick={handleBookConsultation}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-orange-300 bg-orange-50 px-3 py-1.5 text-[11px] font-semibold text-[#EA580C] transition hover:bg-[#F26522] hover:text-white"
              >
                <FaCalendarCheck className="text-xs" />
                <span>Book Call</span>
              </button>
            </div>

            {/* Input Form + Optional Voice Button */}
            <form
              onSubmit={handleFormSubmit}
              className="flex items-center gap-2 border-t border-slate-200 bg-white px-3 py-2.5"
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
                className="flex-1 rounded-xl border border-slate-300 bg-[#F8FAFC] px-3.5 py-2 text-xs text-slate-900 outline-none transition focus:border-[#0369A1] focus:bg-white sm:text-[13px]"
              />

              {speechSupported && (
                <button
                  type="button"
                  onClick={handleToggleVoice}
                  disabled={isLoading}
                  title={isListening ? "Stop voice input" : "Speak your message"}
                  aria-label={
                    isListening ? "Stop voice input" : "Speak your message"
                  }
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border text-xs transition ${
                    isListening
                      ? "animate-pulse border-rose-400 bg-[#C81E2B] text-white"
                      : "border-slate-300 bg-white text-slate-600 hover:border-[#0369A1] hover:text-[#0369A1]"
                  }`}
                >
                  {isListening ? <FaStop /> : <FaMicrophone />}
                </button>
              )}

              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                aria-label="Send message"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0369A1] text-xs text-white transition hover:bg-[#F26522] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <FaPaperPlane />
              </button>
            </form>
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
            className="mb-2.5 flex max-w-[280px] cursor-pointer items-start gap-2.5 rounded-2xl rounded-bl-sm border border-sky-200 bg-white px-3.5 py-2.5 text-xs font-medium text-slate-800 shadow-[0_12px_32px_rgba(15,23,42,0.16)] transition hover:border-[#F26522]"
          >
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#0369A1] to-[#F26522] font-display text-[11px] font-extrabold text-white">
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

      {/* Floating Launcher Button */}
      <button
        type="button"
        onClick={() => (isOpen ? setIsOpen(false) : handleOpenChat())}
        aria-label={
          isOpen ? "Close Advisor Chat" : "Chat with Zara — Webhead Advisor"
        }
        className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#0369A1] via-[#0284C7] to-[#0369A1] px-4 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(3,105,161,0.38)] transition-all duration-200 hover:-translate-y-0.5 hover:from-[#F26522] hover:via-[#EA580C] hover:to-[#C81E2B] hover:shadow-[0_14px_32px_rgba(242,101,34,0.42)]"
      >
        <span className="relative flex h-6 w-6 items-center justify-center rounded-full bg-white/15">
          {isOpen ? (
            <FaTimes className="text-sm" />
          ) : (
            <FaComments className="text-sm" />
          )}
          {!isOpen && (
            <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#0369A1] bg-emerald-400" />
          )}
        </span>
        <span className="hidden sm:inline">
          {isOpen ? "Close Chat" : `Chat with ${ADVISOR_NAME}`}
        </span>
      </button>
    </div>
  );
};

export default WebheadChatbot;