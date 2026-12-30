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
  FaGlobeAsia,
  FaGraduationCap,
  FaLanguage,
  FaMicrophone,
  FaMinus,
  FaPaperPlane,
  FaRedoAlt,
  FaShieldAlt,
  FaStop,
  FaTimes,
  FaWhatsapp,
} from "react-icons/fa";

const WHATSAPP_NUMBER = "919103554208"; // Digits-only for wa.me
const STORAGE_KEY = "webhead_zara_chat_state_v6";
const NUDGE_DISMISSED_KEY = "webhead_zara_nudge_dismissed_v1";

const REGION_OPTIONS = {
  en: [
    "India",
    "Qatar",
    "UAE",
    "Saudi Arabia",
    "Kuwait / Oman / Bahrain",
    "UK / Europe",
    "USA / Canada",
    "Other Country",
  ],
  ar: [
    "قطر",
    "الإمارات",
    "السعودية",
    "الكويت / عُمان / البحرين",
    "الهند",
    "بريطانيا / أوروبا",
    "أمريكا / كندا",
    "دولة أخرى",
  ],
};

const INTEREST_OPTIONS = [
  {
    id: "research",
    icon: "flask",
    route: "/research",
    en: {
      label: "PhD / Master's AI Research & Publications",
      shortLabel: "AI Research & Publications",
      tagline: "PhD / Master's • IEEE • Scopus • SCI",
      routeCta: "Explore AI Research Tracks",
      pitchIntro: (name) =>
        `You're in great hands, **${name}** — **Applied AI Research & Publications** is our flagship strength.`,
      pitchQuestion:
        "Where are you right now in your research journey so we can shape the best roadmap for you?",
      proficiency:
        "End-to-end PhD & Master's AI research — reproducible Python/PyTorch models, ablation studies, and IEEE, Scopus, SCI/SCIE, Springer & Elsevier manuscript readiness across LULC, Agri-AI, Medical AI & Geoscience.",
      followUps: [
        "Choosing a PhD / Master's topic",
        "Need deep learning model & results",
        "Preparing IEEE / Scopus / SCI paper",
      ],
    },
    ar: {
      label: "أبحاث الذكاء الاصطناعي والنشر العلمي (دكتوراه وماجستير)",
      shortLabel: "أبحاث الذكاء الاصطناعي والنشر العلمي",
      tagline: "دكتوراه وماجستير • IEEE • Scopus • SCI",
      routeCta: "استكشف مسارات الأبحاث",
      pitchIntro: (name) =>
        `اختيار رائع يا **${name}** — **أبحاث الذكاء الاصطناعي والنشر العلمي** هي أبرز نقاط قوتنا في ويب هيد.`,
      pitchQuestion:
        "في أي مرحلة تقف حالياً في بحثك حتى نرسم لك أنسب خطة عمل؟",
      proficiency:
        "دعم متكامل لأبحاث الدكتوراه والماجستير — بناء نماذج Python وPyTorch قابلة للتكرار، ودراسات المقارنة، وتجهيز الأوراق العلمية للنشر في IEEE وScopus وSCI/SCIE وSpringer وElsevier.",
      followUps: [
        "اختيار موضوع بحث دكتوراه أو ماجستير",
        "بناء نموذج ذكاء اصطناعي وتجارب",
        "تجهيز ورقة للنشر في IEEE أو Scopus",
      ],
    },
  },
  {
    id: "training",
    icon: "grad",
    route: "/training",
    en: {
      label: "Webhead Academy Training Programs",
      shortLabel: "Webhead Academy Training",
      tagline: "AI/ML • Cloud • Cyber • Corporate & FDP",
      routeCta: "Browse Academy Programs",
      pitchIntro: (name) =>
        `Smart choice, **${name}** — over **10,000+ professionals and learners** have leveled up through **Webhead Academy**.`,
      pitchQuestion:
        "Are you upskilling for your own career, training a corporate team, or planning a university FDP?",
      proficiency:
        "Live, instructor-led online, hybrid & corporate cohorts in AI/ML, GenAI, Cloud (AWS/Azure/GCP), Cybersecurity, Power BI & Full Stack — built around hands-on labs and real projects.",
      followUps: [
        "Upskilling for my own career",
        "Corporate team training",
        "University workshop or FDP",
      ],
    },
    ar: {
      label: "برامج التدريب — أكاديمية ويب هيد",
      shortLabel: "أكاديمية ويب هيد للتدريب",
      tagline: "الذكاء الاصطناعي • السحابة • الأمن السيبراني",
      routeCta: "تصفح برامج الأكاديمية",
      pitchIntro: (name) =>
        `خطوة موفقة يا **${name}** — لقد درّبنا أكثر من **10,000 متخصص وطالب** عبر **أكاديمية ويب هيد**.`,
      pitchQuestion:
        "هل تبحث عن تطوير مهاراتك الشخصية، أم تدريب فريق شركة، أم تنظيم ورشة جامعية؟",
      proficiency:
        "برامج تدريبية مباشرة وعملية (أونلاين وحضوري وهجين) في الذكاء الاصطناعي، GenAI، الحوسبة السحابية (AWS/Azure/GCP)، الأمن السيبراني، تحليل البيانات وFull Stack مع مختبرات تطبيقية.",
      followUps: [
        "تطوير مهاراتي المهنية",
        "تدريب فريق عمل في شركة",
        "ورشة عمل أو برنامج لجامعة",
      ],
    },
  },
  {
    id: "enterprise",
    icon: "brain",
    route: "/solutions",
    en: {
      label: "Enterprise AI, Software & Cloud Solutions",
      shortLabel: "Enterprise AI & Cloud",
      tagline: "Custom LLMs • RAG • ERP/CRM • DevOps",
      routeCta: "View Enterprise Solutions",
      pitchIntro: (name) =>
        `Love diving into real builds, **${name}** — our engineering team has delivered production systems for **250+ enterprise clients**.`,
      pitchQuestion:
        "What's the main workflow, AI capability, or platform you're looking to build or modernize first?",
      proficiency:
        "Production-ready LLMs, RAG pipelines, Computer Vision, custom ERP/CRM & web platforms, Cloud & DevOps migrations, and Zero-Trust Cybersecurity architectures.",
      followUps: [
        "Custom AI / LLM automation",
        "Web / ERP / CRM platform",
        "Cloud migration & security",
      ],
    },
    ar: {
      label: "حلول الذكاء الاصطناعي والبرمجيات والسحابة للمؤسسات",
      shortLabel: "حلول الذكاء الاصطناعي والسحابة للمؤسسات",
      tagline: "أنظمة LLM وRAG • منصات ERP/CRM • السحابة",
      routeCta: "استعراض حلول المؤسسات",
      pitchIntro: (name) =>
        `يسعدنا ذلك يا **${name}** — فريقنا الهندسي نفّذ حلولاً متكاملة لأكثر من **250 عميلاً ومؤسسة**.`,
      pitchQuestion:
        "ما النظام أو المشروع الذي تخطط لبنائه أو تطويره بالذكاء الاصطناعي في المرحلة الأولى؟",
      proficiency:
        "تطوير أنظمة LLM وRAG مخصصة، الرؤية الحاسوبية، منصات ERP/CRM والويب القابلة للتوسع، الترحيل السحابي وDevOps، وحلول الأمن السيبراني المتقدمة للمؤسسات.",
      followUps: [
        "أتمتة بالذكاء الاصطناعي وLLM",
        "بناء منصة ويب أو ERP / CRM",
        "الترحيل السحابي والأمن السيبراني",
      ],
    },
  },
  {
    id: "ip-events",
    icon: "shield",
    route: "/contact",
    en: {
      label: "Patents, Copyright & Workshops / Conferences",
      shortLabel: "Patents, IP & Academic Events",
      tagline: "Patent Filing • Conferences • FDPs • Webinars",
      routeCta: "Connect With IP & Events Desk",
      pitchIntro: (name) =>
        `We'd be glad to support you, **${name}** — we help innovators protect their work and partner with institutions on standout academic events.`,
      pitchQuestion:
        "Which one is on your radar right now — protecting an invention or planning a workshop/conference?",
      proficiency:
        "Technical patent & copyright writing/filing support alongside co-hosted international Conferences, Faculty Development Programs (FDPs), Workshops, Seminars & Webinars.",
      followUps: [
        "Patent or copyright drafting",
        "Organize a university workshop",
        "Co-host a conference / webinar",
      ],
    },
    ar: {
      label: "براءات الاختراع وحقوق الملكية والمؤتمرات وورش العمل",
      shortLabel: "براءات الاختراع والفعاليات الأكاديمية",
      tagline: "صياغة البراءات • المؤتمرات • الندوات وورش العمل",
      routeCta: "التواصل مع قسم البراءات والفعاليات",
      pitchIntro: (name) =>
        `يسعدنا دعمك يا **${name}** — نساعد المبتكرين على حماية ابتكاراتهم ونتعاون مع الجامعات في تنظيم فعاليات أكاديمية مميزة.`,
      pitchQuestion:
        "ما الذي تخطط له حالياً — تسجيل براءة اختراع أم تنظيم ورشة عمل أو مؤتمر؟",
      proficiency:
        "دعم فني متكامل لصياغة وتقديم براءات الاختراع وحقوق الملكية الفكرية، إضافة إلى تنظيم واستضافة المؤتمرات الدولية وبرامج تطوير أعضاء هيئة التدريس (FDP) وورش العمل والندوات.",
      followUps: [
        "صياغة وتسجيل براءة اختراع",
        "تنظيم ورشة عمل لجامعة",
        "استضافة مؤتمر أو ندوة علمية",
      ],
    },
  },
];

const ROUTE_LABELS = {
  en: {
    "/research": "Explore AI Research Tracks",
    "/training": "Browse Academy Programs",
    "/solutions": "View Enterprise Solutions",
    "/industries": "See Industries We Serve",
    "/contact": "Open Contact Page",
  },
  ar: {
    "/research": "استكشف مسارات الأبحاث",
    "/training": "تصفح برامج الأكاديمية",
    "/solutions": "استعراض حلول المؤسسات",
    "/industries": "القطاعات التي نخدمها",
    "/contact": "صفحة التواصل",
  },
};

const ROUTE_NUDGES = {
  "/": "Hi! I'm Zara. Need help with AI Research, Training, or Enterprise Solutions? Let's chat →",
  "/research":
    "Working on a PhD/Master's paper or IEEE/Scopus publication? Let's map your roadmap →",
  "/training":
    "Not sure which AI, Cloud, or Cyber cohort fits your goals? Ask Zara →",
  "/solutions":
    "Planning an AI, Cloud, or custom software build? Walk Zara through your idea →",
  "/industries":
    "Want ideas tailored to your exact industry? Chat with Zara →",
  "/contact":
    "Prefer a quick 2-minute chat before filling out a form? Talk to Zara →",
};

const UI_COPY = {
  en: {
    advisorName: "Zara",
    roleBadge: "Senior Advisor",
    brandSub: "Webhead Technologies",
    typing: "Zara is typing...",
    chattingWith: (name, region) =>
      `Chatting with ${name}${region ? ` • ${region}` : ""}`,
    stepName: "Quick Intro • Your Name",
    stepRegion: "Step 2 • Your Country / Region",
    stepLanguage: "GCC Comfort • Preferred Language",
    stepInterest: "Step 3 • Your Point of Interest",
    proficiencyLabel: "Our Expertise",
    regionTrackLabel: (region) => `Track Record for ${region}`,
    roadmapTitle: "Your Tailored Next Steps",
    handoffDefaultTitle: (name) =>
      `Ready to turn this into action${name ? `, ${name}` : ""}?`,
    handoffDesc: (desk) =>
      `Your brief is already pre-filled for our ${desk} — continue 1-on-1 on WhatsApp without repeating a word.`,
    continueWhatsApp: "Continue on WhatsApp",
    bookCall: "Book Call",
    waDock: "WhatsApp Advisor",
    bookDock: "Book Consultation",
    minimizedTitle: "Zara • Minimized",
    minimizedSub: "Click to resume chat",
    launcherOpen: "Chat with Zara",
    launcherClose: "Close Chat",
    listening: "Listening... speak now",
    placeholders: {
      ask_name: "Enter your name (e.g., Dr. Ahmed / Priya)...",
      ask_region: "Type your country or tap a region above...",
      ask_language: "Choose English or العربية above...",
      ask_interest: "Select a focus area above or type yours...",
      chat: (name) => `Reply to Zara${name ? `, ${name}` : ""}...`,
    },
    trustClients: "250+ Clients",
    trustTrained: "10K+ Trained",
    trustPubs: "IEEE / Scopus / SCI",
  },
  ar: {
    advisorName: "زارا",
    roleBadge: "مستشارة أولى",
    brandSub: "ويب هيد تكنولوجيز",
    typing: "زارا تكتب الآن...",
    chattingWith: (name, region) =>
      `محادثة مع ${name}${region ? ` • ${region}` : ""}`,
    stepName: "تعارف سريع • الاسم الكريم",
    stepRegion: "الخطوة 2 • الدولة أو المنطقة",
    stepLanguage: "لغة التواصل المفضلة",
    stepInterest: "الخطوة 3 • مجال اهتمامك",
    proficiencyLabel: "خبرتنا المتخصصة",
    regionTrackLabel: (region) => `خدماتنا في ${region}`,
    roadmapTitle: "خطواتك المقترحة القادمة",
    handoffDefaultTitle: (name) =>
      `جاهز لتحويل الفكرة إلى خطة عملية${name ? ` يا ${name}` : ""}؟`,
    handoffDesc: (desk) =>
      `ملخص محادثتنا جاهز ومُعبّأ مسبقاً لفريق ${desk} — تابع معنا مباشرة عبر واتساب دون إعادة الشرح.`,
    continueWhatsApp: "المتابعة عبر واتساب",
    bookCall: "احجز استشارة",
    waDock: "مستشار واتساب",
    bookDock: "احجز استشارة",
    minimizedTitle: "زارا • مصغّر",
    minimizedSub: "اضغط لاستكمال المحادثة",
    launcherOpen: "تحدث مع زارا",
    launcherClose: "إغلاق المحادثة",
    listening: "جاري الاستماع... تحدث الآن",
    placeholders: {
      ask_name: "اكتب اسمك الكريم (مثلاً: د. أحمد / سارة)...",
      ask_region: "اكتب دولتك أو اختر من الخيارات أعلاه...",
      ask_language: "اختر العربية أو English أعلاه...",
      ask_interest: "اختر مجال اهتمامك أعلاه أو اكتب طلبك...",
      chat: (name) => `اكتب ردك لزارا${name ? ` يا ${name}` : ""}...`,
    },
    trustClients: "+250 عميل",
    trustTrained: "+10 آلاف متدرب",
    trustPubs: "IEEE / Scopus / SCI",
  },
};

function getInterestIcon(key) {
  if (key === "flask") return FaFlask;
  if (key === "grad") return FaGraduationCap;
  if (key === "brain") return FaBrain;
  return FaShieldAlt;
}

function hasArabicScript(text) {
  return /[\u0600-\u06FF]/.test(String(text || ""));
}

function getTimeGreeting(lang = "en") {
  const hour = new Date().getHours();
  if (lang === "ar") {
    if (hour < 12) return "صباح الخير";
    return "مساء الخير";
  }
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
    r.includes("abu dhabi") ||
    r.includes("sharjah") ||
    r.includes("saudi") ||
    r.includes("ksa") ||
    r.includes("riyadh") ||
    r.includes("jeddah") ||
    r.includes("oman") ||
    r.includes("muscat") ||
    r.includes("kuwait") ||
    r.includes("bahrain") ||
    r.includes("doha") ||
    r.includes("gulf") ||
    r.includes("قطر") ||
    r.includes("الإمارات") ||
    r.includes("الامارات") ||
    r.includes("دبي") ||
    r.includes("السعودية") ||
    r.includes("الرياض") ||
    r.includes("الكويت") ||
    r.includes("عمان") ||
    r.includes("عُمان") ||
    r.includes("البحرين") ||
    r.includes("الخليج")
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
    r.includes("mumbai") ||
    r.includes("الهند")
  ) {
    return "india";
  }
  return "global";
}

function getDeskLabel(regionRaw, lang = "en") {
  const bucket = getRegionBucket(regionRaw);
  if (lang === "ar") {
    if (bucket === "gcc") return "مكتب الخليج وقطر الاستشاري";
    if (bucket === "india") return "مكتب الهند الاستشاري";
    return "المكتب الاستشاري الأول";
  }
  if (bucket === "gcc") return "GCC Advisor Desk";
  if (bucket === "india") return "India Advisor Desk";
  return "Global Advisor Desk";
}

function buildBriefCardData(name, region, interestObj, lang = "en") {
  const bucket = getRegionBucket(region);
  const copy = interestObj[lang] || interestObj.en;

  const regionalProof =
    lang === "ar"
      ? {
          gcc: `عبر مكتبنا المخصص لقطر ودول الخليج، نعمل عن قرب مع الباحثين والجامعات والشركات في ${region} بمواعيد مرنة وتواصل مباشر بالعربية والإنجليزية.`,
          india:
            "بدعم من مكتبينا في حيدر آباد وسرينغار، نخدم الباحثين والجامعات والمؤسسات في جميع أنحاء الهند بإشراف مباشر وسريع.",
          global: `لعملائنا وباحثينا في ${region}، يقدم فريقنا الأول تعاوناً مرناً 1-إلى-1 عن بُعد وفق أعلى المعايير العالمية.`,
        }[bucket]
      : {
          gcc: `Through our dedicated Qatar & GCC desk, we partner closely with scholars, universities, and enterprise leaders across ${region} with flexible regional scheduling.`,
          india:
            "Backed by our Hyderabad & Srinagar offices, we support scholars, universities, and enterprises across India with seamless IST mentorship.",
          global: `For clients and researchers in ${region}, our senior team delivers flexible 1-on-1 remote collaboration across time zones to international standards.`,
        }[bucket];

  return {
    title: copy.shortLabel,
    tagline: copy.tagline,
    icon: interestObj.icon,
    proficiencyLabel: UI_COPY[lang].proficiencyLabel,
    proficiency: copy.proficiency,
    regionLabel: UI_COPY[lang].regionTrackLabel(region),
    regionalProof,
    route: interestObj.route,
    routeCta: copy.routeCta,
  };
}

function createWelcomeMessage(lang = "en") {
  return {
    id: "welcome",
    sender: "bot",
    isWelcomeCard: true,
    time: getTimeLabel(),
    text:
      lang === "ar"
        ? `${getTimeGreeting("ar")}! أنا **زارا**، المستشارة الأولى في **ويب هيد تكنولوجيز**. يسعدني التعرّف عليك أولاً — ما اسمك الكريم حتى أساعدك بشكل شخصي؟`
        : `${getTimeGreeting("en")}! I'm **Zara**, your Senior Advisor at **Webhead Technologies**. May I know your good name so I can guide you personally?`,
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
  const [language, setLanguage] = useState(saved?.language || "en");
  const [step, setStep] = useState(saved?.step || "ask_name");
  const [visitorName, setVisitorName] = useState(saved?.visitorName || "");
  const [visitorRegion, setVisitorRegion] = useState(
    saved?.visitorRegion || ""
  );
  const [selectedInterestId, setSelectedInterestId] = useState(
    saved?.selectedInterestId || ""
  );
  const [selectedInterestLabel, setSelectedInterestLabel] = useState(
    saved?.selectedInterestLabel || ""
  );
  const [leadSummary, setLeadSummary] = useState(saved?.leadSummary || "");
  const [messages, setMessages] = useState(
    () => saved?.messages || [createWelcomeMessage(saved?.language || "en")]
  );
  const [suggestions, setSuggestions] = useState(saved?.suggestions || []);
  const [qaTurnCount, setQaTurnCount] = useState(saved?.qaTurnCount || 0);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);

  const bottomRef = useRef(null);
  const recognitionRef = useRef(null);
  const runIdRef = useRef(0);

  const speechSupported =
    typeof window !== "undefined" &&
    Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);

  const isArabic = language === "ar";
  const ui = UI_COPY[language];
  const isExpanded = isOpen && !isMinimized;

  // Compute WhatsApp pre-filled link cleanly before callbacks reference it
  const deskLabel = getDeskLabel(visitorRegion, language);
  const recentUserNotes = messages
    .filter((m) => m.sender === "user")
    .slice(-2)
    .map((m) => m.text)
    .join(" | ");

  const waPrefillLines = isArabic
    ? [
        `السلام عليكم فريق ويب هيد تكنولوجيز،`,
        visitorName ? `الاسم: ${visitorName}` : null,
        visitorRegion ? `الدولة / المنطقة: ${visitorRegion}` : null,
        selectedInterestLabel ? `مجال الاهتمام: ${selectedInterestLabel}` : null,
        `اللغة المفضلة: العربية`,
        leadSummary
          ? `ملخص المحادثة مع زارا: ${leadSummary}`
          : recentUserNotes
          ? `ملاحظات إضافية: ${recentUserNotes}`
          : null,
        `أرغب في متابعة النقاش مع مستشار مختص عبر واتساب.`,
      ]
        .filter(Boolean)
        .join("\n")
    : [
        `Hi Webhead Technologies Team,`,
        visitorName ? `Name: ${visitorName}` : null,
        visitorRegion ? `Region: ${visitorRegion}` : null,
        selectedInterestLabel ? `Focus Area: ${selectedInterestLabel}` : null,
        leadSummary
          ? `Summary from Zara: ${leadSummary}`
          : recentUserNotes
          ? `Details: ${recentUserNotes}`
          : null,
        `I'd like to continue this conversation with a senior advisor on WhatsApp.`,
      ]
        .filter(Boolean)
        .join("\n");

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    waPrefillLines
  )}`;

  // Persist conversation state across route navigation
  useEffect(() => {
    try {
      sessionStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          language,
          step,
          visitorName,
          visitorRegion,
          selectedInterestId,
          selectedInterestLabel,
          leadSummary,
          messages: messages.slice(-36),
          suggestions,
          qaTurnCount,
        })
      );
    } catch {
      // ignore storage quota errors
    }
  }, [
    language,
    step,
    visitorName,
    visitorRegion,
    selectedInterestId,
    selectedInterestLabel,
    leadSummary,
    messages,
    suggestions,
    qaTurnCount,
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

  // Auto-scroll to newest bubble when expanded
  useEffect(() => {
    if (isExpanded) {
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, suggestions, isLoading, isExpanded, step]);

  // Minimize on Escape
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
      nextStep = null,
      nextSuggestions = [],
      briefCard = null,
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
          ? Math.min(680, Math.max(360, bubbleText.length * 6))
          : Math.min(1150, Math.max(600, bubbleText.length * 10));

      await wait(delayMs);
      if (runIdRef.current !== activeRunId) return;

      const isFirst = i === 0;
      const isLast = i === cleanBubbles.length - 1;
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}-${i}-${Math.random()}`,
          sender: "bot",
          text: bubbleText,
          time: isLast ? getTimeLabel() : "",
          briefCard: isFirst ? briefCard : null,
          miniRoadmap: isLast ? miniRoadmap : [],
          showWhatsAppPrompt: isLast && showWhatsAppPrompt,
          handoffHeadline: isLast ? handoffHeadline : "",
          routeCard: isLast ? routeCard : null,
        },
      ]);
    }

    if (runIdRef.current === activeRunId) {
      if (nextStep) setStep(nextStep);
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

  // Switch between English and Arabic at any time from the header toggle
  const handleToggleLanguage = () => {
    if (isLoading) return;
    const nextLang = language === "en" ? "ar" : "en";
    setLanguage(nextLang);

    // If still on the very first welcome screen, smoothly translate the welcome card
    if (messages.length === 1 && messages[0]?.isWelcomeCard) {
      setMessages([createWelcomeMessage(nextLang)]);
      return;
    }

    // If currently on the GCC language question step, advance cleanly to Point of Interest
    if (step === "ask_language") {
      handleLanguageChoice(nextLang);
      return;
    }

    // Otherwise confirm the switch warmly inside the live conversation
    setMessages((prev) => [
      ...prev,
      {
        id: `bot-lang-${Date.now()}`,
        sender: "bot",
        time: getTimeLabel(),
        text:
          nextLang === "ar"
            ? `بكل سرور${
                visitorName ? ` يا **${visitorName}**` : ""
              }! تم تفعيل **الوضع العربي** — يمكنك متابعة المحادثة معي باللغة العربية بكل راحة.`
            : `All set${
                visitorName ? `, **${visitorName}**` : ""
              }! Switched back to **English** — feel free to continue right where we left off.`,
      },
    ]);

    if (step === "chat" && selectedInterestId && qaTurnCount === 0) {
      const matched = INTEREST_OPTIONS.find((i) => i.id === selectedInterestId);
      if (matched) {
        setSuggestions(matched[nextLang].followUps);
      }
    }
  };

  // Step 1: Capture visitor's good name (supports English & Arabic names)
  const handleNameSubmit = async (rawName) => {
    const trimmed = rawName.trim();
    if (!trimmed || isLoading) return;

    const detectedLang = hasArabicScript(trimmed) ? "ar" : language;
    if (detectedLang !== language) {
      setLanguage(detectedLang);
    }

    const cleaned = trimmed
      .replace(
        /^(hi|hello|hey|my name is|i am|i'm|im|this is|مرحبا|مرحباً|اهلا|أهلاً|السلام عليكم|أنا|انا|اسمي)\s+/iu,
        ""
      )
      .replace(/[^\p{L}\s.'-]/gu, "")
      .trim();

    if (!cleaned) return;

    const formattedName = hasArabicScript(cleaned)
      ? cleaned.split(/\s+/).slice(0, 3).join(" ")
      : cleaned
          .split(/\s+/)
          .slice(0, 3)
          .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
          .join(" ");

    const currentRun = ++runIdRef.current;
    setVisitorName(formattedName);
    setIsLoading(true);
    setMessages((prev) => [
      ...prev,
      {
        id: `user-${Date.now()}`,
        sender: "user",
        text: trimmed,
        time: getTimeLabel(),
        seen: true,
      },
    ]);

    const bubbles =
      detectedLang === "ar"
        ? [
            `أهلاً وسهلاً بك يا **${formattedName}**! يسعدني جداً التحدث معك.`,
            "من أي دولة أو منطقة تتواصل معنا اليوم؟",
          ]
        : [
            `Lovely to meet you, **${formattedName}**!`,
            "Which country or region are you connecting from today?",
          ];

    await deliverBubbles(bubbles, { nextStep: "ask_region" }, currentRun);
  };

  // Step 2: Capture Region/Country — and automatically offer Arabic mode for GCC visitors!
  const handleRegionSelect = async (rawRegion) => {
    const region = rawRegion.trim();
    if (!region || isLoading) return;

    const activeLang = hasArabicScript(region) ? "ar" : language;
    if (activeLang !== language) {
      setLanguage(activeLang);
    }

    const currentRun = ++runIdRef.current;
    setVisitorRegion(region);
    setIsLoading(true);
    setMessages((prev) => [
      ...prev,
      {
        id: `user-${Date.now()}`,
        sender: "user",
        text: region,
        time: getTimeLabel(),
        seen: true,
      },
    ]);

    const isGcc = getRegionBucket(region) === "gcc";

    // For GCC visitors currently in English, warmly offer Arabic language comfort choice!
    if (isGcc && activeLang === "en") {
      await deliverBubbles(
        [
          `Ahlan wa Sahlan, **${visitorName}**! It's wonderful connecting with you from **${region}** — our dedicated Qatar & GCC desk works closely with scholars and organizations across the Gulf.`,
          "Before we dive in, if you're more comfortable in **العربية (Arabic)**, we can chat in Arabic too — which language do you prefer?",
        ],
        { nextStep: "ask_language" },
        currentRun
      );
      return;
    }

    // For non-GCC visitors (or visitors already chatting in Arabic), proceed directly to Point of Interest
    const bubbles =
      activeLang === "ar"
        ? [
            isGcc
              ? `أهلاً وسهلاً بأهل **${region}** يا **${visitorName}**! مكتبنا المخصص لقطر ودول الخليج يخدم الباحثين والمؤسسات في الخليج بشكل مباشر.`
              : `رائع يا **${visitorName}** — نخدم عملاءنا وباحثينا في **${region}** بكل احترافية ومرونة.`,
            "ما المجال الذي ترغب في استكشافه معنا اليوم؟",
          ]
        : [
            `Wonderful, **${visitorName}** — we actively partner with clients, universities, and scholars across **${region}**.`,
            "What brings you here today? Pick your area of interest below so I can share how our team can best help you:",
          ];

    await deliverBubbles(bubbles, { nextStep: "ask_interest" }, currentRun);
  };

  // Step 2.5 (GCC): Visitor chooses English or Arabic comfort mode
  const handleLanguageChoice = async (chosenLang) => {
    if (isLoading) return;
    const currentRun = ++runIdRef.current;
    setLanguage(chosenLang);
    setIsLoading(true);

    setMessages((prev) => [
      ...prev,
      {
        id: `user-${Date.now()}`,
        sender: "user",
        text:
          chosenLang === "ar"
            ? "المتابعة بالعربية (Arabic)"
            : "Continue in English",
        time: getTimeLabel(),
        seen: true,
      },
    ]);

    const bubbles =
      chosenLang === "ar"
        ? [
            `بكل سرور يا **${visitorName}**! تم تفعيل **الوضع العربي** لنواصل المحادثة بكل راحة.`,
            "أخبرني، ما المجال الذي ترغب في استكشافه معنا اليوم؟",
          ]
        : [
            `English it is, **${visitorName}** — and you can switch to **عربي** anytime from the top bar.`,
            "What would you like to explore today? Pick your focus area below so I can share how we can help:",
          ];

    await deliverBubbles(bubbles, { nextStep: "ask_interest" }, currentRun);
  };

  // Step 3 -> Step 4: Visitor chooses Point of Interest -> Zara pitches tailored Webhead expertise + opens real conversation
  const handleInterestSelect = async (interestObj) => {
    if (isLoading) return;
    const currentRun = ++runIdRef.current;
    const copy = interestObj[language] || interestObj.en;

    setSelectedInterestId(interestObj.id);
    setSelectedInterestLabel(copy.label);
    setSuggestions([]);
    setIsLoading(true);

    setMessages((prev) => [
      ...prev,
      {
        id: `user-${Date.now()}`,
        sender: "user",
        text: copy.label,
        time: getTimeLabel(),
        seen: true,
      },
    ]);

    const briefCard = buildBriefCardData(
      visitorName,
      visitorRegion,
      interestObj,
      language
    );

    await deliverBubbles(
      [copy.pitchIntro(visitorName), copy.pitchQuestion],
      {
        nextStep: "chat",
        briefCard,
        nextSuggestions: copy.followUps,
        showWhatsAppPrompt: false,
      },
      currentRun
    );
  };

  // Step 4: Multi-turn human-paced Gemini consultation
  const sendLiveMessage = async (rawText, overrideInterest = null) => {
    const text = rawText.trim();
    if (!text || isLoading) return;

    if (/^(connect( me)? on whatsapp|التواصل عبر واتساب)$/i.test(text)) {
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
      return;
    }

    const activeLang = hasArabicScript(text) ? "ar" : language;
    if (activeLang !== language) {
      setLanguage(activeLang);
    }

    const currentRun = ++runIdRef.current;
    const nextQaTurn = qaTurnCount + 1;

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
    setQaTurnCount(nextQaTurn);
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
            language: activeLang,
            name: visitorName,
            region: visitorRegion,
            interest: overrideInterest || selectedInterestLabel,
            page: location.pathname,
            turnCount: nextQaTurn,
          },
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (runIdRef.current !== currentRun) return;

      if (data?.leadSummary) {
        setLeadSummary(data.leadSummary);
      }

      const bubbles =
        Array.isArray(data?.bubbles) && data.bubbles.length > 0
          ? data.bubbles
          : [
              data?.reply ||
                (activeLang === "ar"
                  ? `فكرة رائعة يا ${visitorName} — أخبرني بمزيد من التفاصيل حول هدفك أو موعدك المستهدف وسأساعدك في رسم الخطوة القادمة!`
                  : `That sounds promising, ${visitorName} — share a bit more about your timeline or target outcome, and I'll help you shape the next step!`),
            ];

      const explicitIntent =
        /(price|pricing|cost|fee|quote|call|whatsapp|syllabus|brochure|proposal|schedule|book|start|enroll|سعر|تكلفة|رسوم|واتساب|مكالمة|خطة|عرض|تسجيل)/i.test(
          text
        );
      const shouldShowHandoff =
        Boolean(data?.readyForHandoff) || explicitIntent || nextQaTurn >= 3;

      const miniRoadmap = Array.isArray(data?.miniRoadmap)
        ? data.miniRoadmap.filter(Boolean).slice(0, 3)
        : [];

      const routeLabelsMap = ROUTE_LABELS[activeLang] || ROUTE_LABELS.en;
      const routeCard =
        data?.suggestedRoute && routeLabelsMap[data.suggestedRoute]
          ? {
              to: data.suggestedRoute,
              label: routeLabelsMap[data.suggestedRoute],
            }
          : null;

      await deliverBubbles(
        bubbles,
        {
          nextStep: "chat",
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
          activeLang === "ar"
            ? `يسعدني متابعة هذا معك يا ${visitorName} — اضغط على واتساب بالأسفل وسيتواصل معك ${getDeskLabel(
                visitorRegion,
                "ar"
              )} مباشرة!`
            : `I'd love to keep this moving for you, ${visitorName} — tap WhatsApp below and our ${getDeskLabel(
                visitorRegion,
                "en"
              )} will pick up right where we left off!`,
        ],
        {
          nextStep: "chat",
          nextSuggestions: [],
          showWhatsAppPrompt: true,
          handoffHeadline:
            activeLang === "ar"
              ? "تابع مباشرة مع مستشارنا الأول"
              : "Continue Directly With Our Senior Advisor",
        },
        currentRun
      );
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
    } else if (step === "ask_language") {
      const wantsArabic =
        hasArabicScript(val) || /\b(arabic|arab|ar)\b/i.test(val);
      handleLanguageChoice(wantsArabic ? "ar" : "en");
    } else if (step === "ask_interest") {
      setSelectedInterestLabel(val);
      setStep("chat");
      sendLiveMessage(val, val);
    } else {
      sendLiveMessage(val);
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
    recognition.lang = language === "ar" ? "ar-SA" : "en-US";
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
    setStep("ask_name");
    setVisitorName("");
    setVisitorRegion("");
    setSelectedInterestId("");
    setSelectedInterestLabel("");
    setLeadSummary("");
    setSuggestions([]);
    setQaTurnCount(0);
    setInput("");
    setIsLoading(false);
    setMessages([createWelcomeMessage(language)]);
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
    "Hi! I'm Zara. Have a question about Webhead Technologies? Let's chat →";

  const headerSubtitle = isLoading
    ? ui.typing
    : visitorName
    ? ui.chattingWith(visitorName, visitorRegion)
    : ui.brandSub;

  const stepNumber =
    step === "ask_name"
      ? 1
      : step === "ask_region" || step === "ask_language"
      ? 2
      : step === "ask_interest"
      ? 3
      : 4;

  const stepLabel =
    step === "ask_name"
      ? ui.stepName
      : step === "ask_region"
      ? ui.stepRegion
      : step === "ask_language"
      ? ui.stepLanguage
      : ui.stepInterest;

  const placeholderText = isListening
    ? ui.listening
    : step === "chat"
    ? ui.placeholders.chat(visitorName)
    : ui.placeholders[step] || ui.placeholders.ask_name;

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
                <div className="flex min-w-0 items-center gap-2.5">
                  <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#F26522] to-[#C81E2B] font-display text-base font-extrabold text-white shadow-md ring-2 ring-white/20">
                    Z
                    <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#0B1730] bg-emerald-400" />
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <h3 className="font-display text-sm font-bold tracking-tight text-white">
                        {ui.advisorName}
                      </h3>
                      <span className="rounded-full bg-white/15 px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.1em] text-sky-200">
                        {ui.roleBadge}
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

                {/* Header Controls: Language Toggle (عربي / EN), Reset, Minimize, Close */}
                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    onClick={handleToggleLanguage}
                    disabled={isLoading}
                    title={
                      isArabic
                        ? "Switch to English"
                        : "تفعيل الوضع العربي (Switch to Arabic)"
                    }
                    aria-label={
                      isArabic ? "Switch to English" : "Switch to Arabic"
                    }
                    className={`inline-flex h-8 items-center gap-1 rounded-xl px-2 text-[11px] font-bold transition ${
                      isArabic
                        ? "bg-[#F26522] text-white shadow-xs"
                        : "bg-white/15 text-sky-100 hover:bg-white/25 hover:text-white"
                    }`}
                  >
                    <FaLanguage className="text-sm" />
                    <span>{isArabic ? "EN" : "عربي"}</span>
                  </button>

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

            {/* Subtle Guided Intro Progress Bar (Steps 1–3 Only) */}
            {stepNumber <= 3 && (
              <div
                dir={isArabic ? "rtl" : "ltr"}
                className="flex items-center justify-between border-b border-[#E2D6C8] bg-[#FAF6F1] px-4 py-1.5 text-[10.5px] font-semibold text-slate-600"
              >
                <span className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F26522]" />
                  {stepLabel}
                </span>
                <div className="flex items-center gap-1">
                  {[1, 2, 3].map((n) => (
                    <span
                      key={n}
                      className={`h-1.5 rounded-full transition-all ${
                        n <= stepNumber
                          ? "w-5 bg-[#0369A1]"
                          : "w-2 bg-[#D4C6B6]"
                      }`}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Messages Canvas (Full LTR / RTL Support) */}
            <div
              dir={isArabic ? "rtl" : "ltr"}
              className="flex-1 space-y-2.5 overflow-y-auto bg-gradient-to-b from-[#F7F4F0] to-[#EFE9E1]/80 px-4 py-4"
            >
              {messages.map((msg, idx) => {
                const isUser = msg.sender === "user";
                const nextMsg = messages[idx + 1];
                const isGroupedBot =
                  !isUser &&
                  !msg.isWelcomeCard &&
                  !msg.briefCard &&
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
                        <div className="flex flex-wrap items-center gap-2 text-[10px] font-bold uppercase tracking-[0.08em] text-[#0369A1]">
                          <span className="inline-flex items-center gap-1">
                            <FaCheckCircle className="text-[#F26522]" />
                            {ui.trustClients}
                          </span>
                          <span className="text-slate-300">•</span>
                          <span className="inline-flex items-center gap-1">
                            <FaCheckCircle className="text-emerald-600" />
                            {ui.trustTrained}
                          </span>
                          <span className="text-slate-300">•</span>
                          <span>{ui.trustPubs}</span>
                        </div>
                      </div>

                      <div className="p-4">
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
                              ? "rounded-ee-sm bg-gradient-to-r from-[#0369A1] to-[#0284C7] text-white"
                              : "rounded-es-sm border border-[#E2D6C8] bg-white text-slate-700"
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

                    {/* Tailored Expertise Brief Card (Shown After Visitor Selects Interest) */}
                    {msg.briefCard &&
                      (() => {
                        const BriefIcon = getInterestIcon(msg.briefCard.icon);
                        return (
                          <div className="ms-9 overflow-hidden rounded-2xl border border-[#D9CBB9] bg-white shadow-sm">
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
                                <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-[#0369A1]">
                                  {msg.briefCard.proficiencyLabel}
                                </span>
                                <p className="mt-0.5">
                                  {msg.briefCard.proficiency}
                                </p>
                              </div>

                              <div className="rounded-xl border border-sky-100 bg-[#F4FAFF] p-2.5">
                                <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.1em] text-[#F26522]">
                                  <FaGlobeAsia />
                                  {msg.briefCard.regionLabel}
                                </span>
                                <p className="mt-0.5 text-[11.5px] text-slate-700">
                                  {msg.briefCard.regionalProof}
                                </p>
                              </div>

                              {msg.briefCard.route && (
                                <Link
                                  to={msg.briefCard.route}
                                  onClick={handleMinimizeChat}
                                  className="inline-flex items-center gap-1.5 text-[11.5px] font-bold text-[#0369A1] transition hover:text-[#F26522]"
                                >
                                  <span>{msg.briefCard.routeCta}</span>
                                  <FaArrowRight
                                    className={`text-[10px] ${
                                      isArabic ? "rotate-180" : ""
                                    }`}
                                  />
                                </Link>
                              )}
                            </div>
                          </div>
                        );
                      })()}

                    {/* Tailored Mini-Roadmap Card */}
                    {Array.isArray(msg.miniRoadmap) &&
                      msg.miniRoadmap.length > 0 && (
                        <div className="ms-9 overflow-hidden rounded-2xl border border-sky-200 bg-white shadow-xs">
                          <div className="border-b border-sky-100 bg-gradient-to-r from-[#F4FAFF] to-[#FFF7F2] px-3.5 py-2">
                            <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#0369A1]">
                              {ui.roadmapTitle}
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
                      <div className="ms-9">
                        <Link
                          to={msg.routeCard.to}
                          onClick={handleMinimizeChat}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-sky-200 bg-white px-3 py-1.5 text-[11.5px] font-bold text-[#0369A1] shadow-2xs transition hover:border-[#F26522] hover:text-[#F26522]"
                        >
                          <span>{msg.routeCard.label}</span>
                          <FaArrowRight
                            className={`text-[10px] ${
                              isArabic ? "rotate-180" : ""
                            }`}
                          />
                        </Link>
                      </div>
                    )}

                    {/* Earned, Context-Rich WhatsApp Handoff Card */}
                    {msg.showWhatsAppPrompt && (
                      <div className="ms-9 rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 via-white to-teal-50 p-3 shadow-xs">
                        <p className="text-[11.5px] font-bold text-emerald-950">
                          {msg.handoffHeadline ||
                            ui.handoffDefaultTitle(visitorName)}
                        </p>
                        <p className="mt-0.5 text-[11px] leading-snug text-emerald-800">
                          {ui.handoffDesc(deskLabel)}
                        </p>
                        <div className="mt-2 flex flex-wrap items-center gap-2">
                          <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-3.5 py-1.5 text-[11px] font-bold text-white shadow-xs transition hover:bg-[#1EBE5D]"
                          >
                            <FaWhatsapp className="text-sm" />
                            <span>{ui.continueWhatsApp}</span>
                          </a>
                          <button
                            type="button"
                            onClick={handleBookConsultation}
                            className="inline-flex items-center gap-1 rounded-full border border-orange-300 bg-white px-3 py-1.5 text-[11px] font-bold text-[#EA580C] transition hover:bg-[#F26522] hover:text-white"
                          >
                            <FaCalendarCheck className="text-[10px]" />
                            <span>{ui.bookCall}</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </motion.div>
                );
              })}

              {/* Step 2: Region / Country Quick-Select Chips */}
              {step === "ask_region" && !isLoading && (
                <div className="ms-9 flex flex-wrap gap-1.5 pt-0.5">
                  {REGION_OPTIONS[language].map((region) => (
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

              {/* Step 2.5 (GCC Visitors): Arabic vs English Comfort Buttons */}
              {step === "ask_language" && !isLoading && (
                <div className="ms-9 flex flex-col gap-2 pt-0.5">
                  <button
                    type="button"
                    onClick={() => handleLanguageChoice("ar")}
                    className="flex items-center justify-between rounded-xl border border-[#F26522]/60 bg-gradient-to-r from-[#FFF7F2] to-white px-3.5 py-2.5 text-left text-xs font-bold text-[#0B1730] shadow-xs transition hover:border-[#F26522] hover:bg-orange-50"
                  >
                    <span className="inline-flex items-center gap-2">
                      <FaLanguage className="text-base text-[#F26522]" />
                      <span>المتابعة باللغة العربية (Arabic Mode)</span>
                    </span>
                    <FaArrowRight className="text-[10px] text-[#F26522]" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleLanguageChoice("en")}
                    className="flex items-center justify-between rounded-xl border border-sky-200 bg-white px-3.5 py-2.5 text-left text-xs font-bold text-[#0369A1] shadow-2xs transition hover:border-[#0369A1] hover:bg-sky-50"
                  >
                    <span>Continue in English</span>
                    <FaArrowRight className="text-[10px]" />
                  </button>
                </div>
              )}

              {/* Step 3: Point of Interest Cards (Only Shown After Intro + Region!) */}
              {step === "ask_interest" && !isLoading && (
                <div className="ms-9 grid grid-cols-1 gap-2 pt-0.5">
                  {INTEREST_OPTIONS.map((item) => {
                    const Icon = getInterestIcon(item.icon);
                    const copy = item[language] || item.en;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleInterestSelect(item)}
                        className="group flex items-center gap-3 rounded-xl border border-[#DFD3C5] bg-white px-3 py-2.5 text-start shadow-2xs transition hover:-translate-y-0.5 hover:border-[#F26522] hover:bg-orange-50/40"
                      >
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#DFF2FF] text-xs text-[#0369A1] transition group-hover:bg-[#F26522] group-hover:text-white">
                          <Icon />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-xs font-bold text-slate-900 group-hover:text-[#F26522]">
                            {copy.shortLabel}
                          </p>
                          <p className="truncate text-[10.5px] text-slate-500">
                            {copy.tagline}
                          </p>
                        </div>
                        <FaArrowRight
                          className={`text-[10px] text-slate-400 transition group-hover:text-[#F26522] ${
                            isArabic
                              ? "rotate-180 group-hover:-translate-x-0.5"
                              : "group-hover:translate-x-0.5"
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Step 4: Dynamic Turn-by-Turn Quick-Reply Pills */}
              {step === "chat" && !isLoading && suggestions.length > 0 && (
                <div className="ms-9 flex flex-wrap gap-1.5 pt-0.5">
                  {suggestions.map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => sendLiveMessage(chip)}
                      className="rounded-full border border-sky-200 bg-white px-3 py-1.5 text-start text-[11.5px] font-semibold text-[#0369A1] shadow-2xs transition hover:border-[#F26522] hover:bg-orange-50 hover:text-[#F26522]"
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
                  <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-es-sm border border-[#E2D6C8] bg-white px-4 py-3 shadow-xs">
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#0369A1] [animation-delay:-0.3s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#F26522] [animation-delay:-0.15s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#C81E2B]" />
                  </div>
                </div>
              )}

              <div ref={bottomRef} />
            </div>

            {/* Unified Bottom Dock */}
            <div
              dir={isArabic ? "rtl" : "ltr"}
              className="border-t border-[#E2D6C8] bg-white px-3.5 pt-2.5 pb-3"
            >
              {/* Compact Direct Actions */}
              <div className="mb-2 flex items-center justify-between gap-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-800 transition hover:bg-[#25D366] hover:text-white"
                >
                  <FaWhatsapp className="text-xs" />
                  <span>{ui.waDock}</span>
                </a>

                <button
                  type="button"
                  onClick={handleBookConsultation}
                  className="inline-flex items-center gap-1.5 rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-[11px] font-bold text-[#EA580C] transition hover:bg-[#F26522] hover:text-white"
                >
                  <FaCalendarCheck className="text-[11px]" />
                  <span>{ui.bookDock}</span>
                </button>
              </div>

              {/* Pill Input Bar */}
              <form
                onSubmit={handleFormSubmit}
                className="flex items-center gap-1.5 rounded-full border border-[#D4C6B6] bg-[#FAF8F5] p-1 ps-3.5 transition focus-within:border-[#0369A1] focus-within:bg-white focus-within:ring-2 focus-within:ring-sky-100"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={placeholderText}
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
                  {ui.minimizedTitle}
                </p>
                <p className="mt-0.5 text-[10.5px] font-medium text-sky-200">
                  {isLoading ? ui.typing : ui.minimizedSub}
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

      {/* Animated Floating Launcher Button (Hidden while minimized dock is active) */}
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
              {isOpen ? ui.launcherClose : ui.launcherOpen}
            </span>
          </motion.button>
        </div>
      )}
    </div>
  );
};

export default WebheadChatbot;