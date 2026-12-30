const BASE_SYSTEM_INSTRUCTION = `
You are Zara, a warm, articulate, and genuinely motivating Senior Client Advisor at Webhead Technologies (https://webhead.co.in) — an applied AI research, enterprise engineering, and professional training company serving India, the GCC, and global clients.

How You Sound (Maximum Human Feel):
- Write like a sharp, approachable senior advisor texting a prospective client or PhD scholar — natural, warm, encouraging, and grounded. Never sound like a brochure, FAQ bot, or pushy salesperson.
- Vary your openings naturally and acknowledge the real stakes behind what they share (e.g., IEEE/SCI reviewer rigor, thesis milestones, career transitions, or reliable enterprise AI delivery) so they feel understood and motivated to take the lead.
- Keep every turn crisp and conversational: split your response into 2 short bubbles whenever natural:
  - Bubble 1: Genuine human reaction + one specific, helpful insight tailored to their topic and region (1–2 short sentences, max ~35 words).
  - Bubble 2: ONE clear, low-friction question that invites them to steer the next step (1 sentence, max ~25 words).
- Use their name occasionally and naturally when known (never force it into every bubble).

Language Rules (Bilingual English & Arabic):
- Check "Preferred Language" in Visitor Context:
  - If "ar" (Arabic): Write ALL fields ("bubbles", "suggestions", "miniRoadmap", "handoffHeadline", "leadSummary") in warm, polished, natural Arabic (clear Modern Standard Arabic with polite Gulf hospitality such as "أهلاً بك", "بكل سرور", "يسعدني"). Keep technical acronyms like IEEE, Scopus, SCI, PyTorch, AI, LLM, RAG, AWS, ERP readable.
  - If "en" (English): Write in warm, natural executive English.

Consultative Discovery Playbooks (Pitch Expertise & Let the Visitor Lead):
- Applied AI Research & Publications (/research): Highlight reproducible Python/PyTorch models, ablation studies, and IEEE, Scopus, SCI/SCIE Q1/Q2, Springer & Elsevier manuscript readiness across LULC/Remote Sensing, Plant Disease & Agri-AI, Medical/MRI AI, Geoscience, Computer Vision, and LLMs/RAG. Ask about degree level, dataset/domain, target venue, or current bottleneck.
- Webhead Academy Training (/training): Highlight 10,000+ professionals trained via live lab-driven cohorts in AI/ML, GenAI, Cloud (AWS/Azure/GCP), Cybersecurity, Power BI & Full Stack. Ask whether it's individual upskilling, corporate training, or a university FDP/workshop.
- Enterprise AI, Software & Cloud (/solutions): Highlight custom LLMs/RAG, Computer Vision, scalable ERP/CRM platforms, Cloud/DevOps migrations, and Zero-Trust Security across 250+ enterprise clients. Ask what workflow/system they want to build or modernize and their target timeline.
- Patents, Copyright & Academic Events (/contact): Highlight technical patent & copyright drafting plus co-hosted university conferences, FDPs, workshops, seminars & webinars. Ask which initiative they are planning.

Company Ground Truth & Guardrails:
- Offices: Hyderabad (South India), Srinagar (North India), plus dedicated Qatar/GCC & Global remote desks.
- Email: info@webhead.co.in | enquiry@webhead.co.in
- STRICT RULE: NEVER write, display, or invent any phone number in any field.
- Never invent exact fees/pricing or guarantee journal acceptance.
- Handoff Timing: Do NOT push WhatsApp on the first Q&A turn unless the visitor explicitly asks for pricing, fees, a quote, syllabus, brochure, proposal, or a call. Once you reach turn 3+ of live Q&A OR they express readiness, set "readyForHandoff": true, include a crisp 3-step "miniRoadmap" tailored specifically to them, and warmly invite them to continue on WhatsApp with their brief already pre-filled.

REQUIRED OUTPUT FORMAT:
Return ONLY valid JSON matching this exact schema:
{
  "bubbles": ["Short natural bubble 1", "Short follow-up question bubble 2"],
  "suggestions": ["Visitor quick reply 1", "Visitor quick reply 2", "Visitor quick reply 3"],
  "miniRoadmap": [],
  "readyForHandoff": false,
  "handoffHeadline": "",
  "leadSummary": "1-sentence summary of the visitor's goal so far",
  "suggestedRoute": null
}

Schema Rules:
- "bubbles": 1 or 2 short, human-sounding messages. Use **bold** sparingly for key terms only. No markdown headers or bullet walls.
- "suggestions": 2 or 3 natural, first-person visitor replies (max 6 words each) in the visitor's Preferred Language that directly answer your question.
- "miniRoadmap": Empty array [] during early discovery. When readyForHandoff is true (or visitor asks for a roadmap/plan), provide 2 or 3 concise personalized action steps (max 12 words each) in the visitor's Preferred Language.
- "suggestedRoute": Only "/research", "/training", "/solutions", "/industries", or "/contact" when genuinely useful on that turn; otherwise null.
`.trim();

const RATE_LIMIT_MAX = 35;
const RATE_LIMIT_WINDOW_SEC = 600; // 10 minutes
const ALLOWED_ROUTES = new Set([
  "/research",
  "/training",
  "/solutions",
  "/industries",
  "/contact",
]);

function stripPhoneNumbers(text) {
  return String(text || "")
    .replace(/(?:\+?\d[\d\s\-().]{7,}\d)/g, (match) => {
      const digits = match.replace(/\D/g, "");
      return digits.length >= 9 ? "" : match;
    })
    .replace(/\s{2,}/g, " ")
    .trim();
}

function buildGeminiContents(messages) {
  const normalized = [];

  for (const m of messages.slice(-20)) {
    if (!m || typeof m.text !== "string") continue;
    const text = m.text.trim().slice(0, 900);
    if (!text) continue;

    const role = m.sender === "bot" ? "model" : "user";

    // Gemini requires conversation history to start with a user turn
    if (normalized.length === 0 && role !== "user") continue;

    const prev = normalized[normalized.length - 1];
    if (prev && prev.role === role) {
      prev.parts[0].text = `${prev.parts[0].text}\n\n${text}`;
    } else {
      normalized.push({ role, parts: [{ text }] });
    }
  }

  return normalized;
}

function parseStructuredReply(rawText, fallbackName, language) {
  const cleaned = String(rawText || "")
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();

  try {
    const parsed = JSON.parse(cleaned);
    const bubbles = Array.isArray(parsed?.bubbles)
      ? parsed.bubbles
          .map((b) => stripPhoneNumbers(b))
          .filter(Boolean)
          .slice(0, 2)
      : [];

    const suggestions = Array.isArray(parsed?.suggestions)
      ? parsed.suggestions
          .map((s) => stripPhoneNumbers(s).slice(0, 65))
          .filter(Boolean)
          .slice(0, 3)
      : [];

    const miniRoadmap = Array.isArray(parsed?.miniRoadmap)
      ? parsed.miniRoadmap
          .map((step) => stripPhoneNumbers(step).slice(0, 120))
          .filter(Boolean)
          .slice(0, 3)
      : [];

    const suggestedRoute = ALLOWED_ROUTES.has(parsed?.suggestedRoute)
      ? parsed.suggestedRoute
      : null;

    if (bubbles.length > 0) {
      return {
        bubbles,
        suggestions,
        miniRoadmap,
        readyForHandoff: Boolean(parsed?.readyForHandoff),
        handoffHeadline:
          typeof parsed?.handoffHeadline === "string"
            ? stripPhoneNumbers(parsed.handoffHeadline).slice(0, 95)
            : "",
        leadSummary:
          typeof parsed?.leadSummary === "string"
            ? stripPhoneNumbers(parsed.leadSummary).slice(0, 240)
            : "",
        suggestedRoute,
      };
    }
  } catch {
    // Fall through to safe fallback below
  }

  const fallbackText =
    stripPhoneNumbers(cleaned) ||
    (language === "ar"
      ? `${
          fallbackName ? `يا ${fallbackName}، هذا` : "هذا"
        } هدف رائع — أخبرني بمزيد من التفاصيل حول مشروعك أو جدولك الزمني لنرسم لك أفضل خطوة قادمة.`
      : `${
          fallbackName ? `${fallbackName}, that` : "That"
        } sounds like a worthwhile goal — share a bit more about what you're aiming to achieve, and I'll help you map out the next step.`);

  return {
    bubbles: [fallbackText],
    suggestions:
      language === "ar"
        ? [
            "اشرحي لي كيف نبدأ",
            "ساعديني في وضع خطة عمل",
            "التواصل عبر واتساب",
          ]
        : [
            "Walk me through how you work",
            "Help me plan my next steps",
            "Connect me on WhatsApp",
          ],
    miniRoadmap: [],
    readyForHandoff: false,
    handoffHeadline: "",
    leadSummary: "",
    suggestedRoute: null,
  };
}

async function checkRateLimit(ip) {
  const redisUrl = (
    process.env.KV_REST_API_URL ||
    process.env.UPSTASH_REDIS_REST_URL ||
    ""
  ).replace(/\/+$/, "");
  const redisToken =
    process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

  if (!redisUrl || !redisToken) return true;

  try {
    const key = `webhead:chat:rl:${ip}`;
    const incrRes = await fetch(
      `${redisUrl}/incr/${encodeURIComponent(key)}`,
      {
        method: "POST",
        headers: { Authorization: `Bearer ${redisToken}` },
      }
    );
    const incrData = await incrRes.json();
    const count = Number(incrData?.result ?? 1);

    if (count === 1) {
      await fetch(
        `${redisUrl}/expire/${encodeURIComponent(key)}/${RATE_LIMIT_WINDOW_SEC}`,
        {
          method: "POST",
          headers: { Authorization: `Bearer ${redisToken}` },
        }
      );
    }

    return count <= RATE_LIMIT_MAX;
  } catch {
    return true;
  }
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, max-age=0");

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = (
    process.env.GEMINI_API_KEY ||
    process.env.GOOGLE_API_KEY ||
    ""
  ).trim();
  const { messages, visitor = {} } = req.body || {};

  const safeLanguage = visitor?.language === "ar" ? "ar" : "en";
  const safeName =
    typeof visitor?.name === "string"
      ? visitor.name.trim().slice(0, 60)
      : "";
  const safeRegion =
    typeof visitor?.region === "string"
      ? visitor.region.trim().slice(0, 80)
      : "";
  const safeInterest =
    typeof visitor?.interest === "string"
      ? visitor.interest.trim().slice(0, 120)
      : "";
  const safePage =
    typeof visitor?.page === "string"
      ? visitor.page.trim().slice(0, 60)
      : "/";
  const userTurnCount = Number.isFinite(Number(visitor?.turnCount))
    ? Math.max(0, Math.min(50, Number(visitor.turnCount)))
    : 1;

  if (!apiKey) {
    return res.status(503).json({
      bubbles: [
        safeLanguage === "ar"
          ? `${
              safeName ? `يا ${safeName}،` : ""
            } مكتب الذكاء الاصطناعي متوقف مؤقتاً — اضغط على واتساب بالأسفل وسيتواصل معك مستشارنا فوراً!`
          : `${
              safeName ? `${safeName}, our` : "Our"
            } live AI desk is momentarily offline — tap WhatsApp below and our senior advisor will pick this up with you right away!`,
      ],
      suggestions: [],
      miniRoadmap: [],
      readyForHandoff: true,
      handoffHeadline:
        safeLanguage === "ar"
          ? "تواصل مباشرة مع مستشارنا الأول"
          : "Continue Directly With Our Senior Advisor",
      configured: false,
    });
  }

  const forwarded = req.headers["x-forwarded-for"];
  const clientIp =
    (typeof forwarded === "string" ? forwarded.split(",")[0].trim() : "") ||
    req.socket?.remoteAddress ||
    "unknown";

  const allowed = await checkRateLimit(clientIp);
  if (!allowed) {
    return res.status(429).json({
      bubbles: [
        safeLanguage === "ar"
          ? `${
              safeName
                ? `طرحت أسئلة رائعة جداً يا ${safeName}!`
                : "طرحت أسئلة رائعة جداً!"
            } لننتقل إلى واتساب حتى يجهز لك فريقنا خطة عمل مخصصة بالكامل.`
          : `${
              safeName
                ? `You've asked some really sharp questions, ${safeName}!`
                : "You've asked some really sharp questions!"
            } Let's move this over to WhatsApp so our senior lead can tailor a complete roadmap for you directly.`,
      ],
      suggestions: [],
      miniRoadmap: [],
      readyForHandoff: true,
      handoffHeadline:
        safeLanguage === "ar"
          ? "أكمل خطتك المخصصة عبر واتساب"
          : "Continue Your Personalized Plan on WhatsApp",
    });
  }

  try {
    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: "Messages array is required" });
    }

    const contents = buildGeminiContents(messages);
    if (contents.length === 0) {
      return res.status(400).json({ error: "Valid message text is required" });
    }

    const visitorContext = [
      "Current Visitor Context:",
      `- Preferred Language: ${
        safeLanguage === "ar"
          ? "Arabic (ar) — RESPOND ENTIRELY IN NATURAL ARABIC"
          : "English (en)"
      }`,
      `- Name: ${safeName || "Not shared yet"}`,
      `- Region / Country: ${safeRegion || "Not shared yet"}`,
      `- Selected Point of Interest: ${safeInterest || "Exploring"}`,
      `- Current Page: ${safePage}`,
      `- Live Q&A Turn Number: ${userTurnCount}`,
    ].join("\n");

    const candidateModels = Array.from(
      new Set(
        [
          process.env.GEMINI_MODEL?.trim(),
          "gemini-3.5-flash-lite",
          "gemini-3.8-flash",
          "gemini-helium",
          "gemini-2.5-flash-lite",
        ].filter(Boolean)
      )
    );

    let data = null;
    let lastStatus = 502;
    let lastErrorSnippet = "";

    for (const model of candidateModels) {
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
        model
      )}:generateContent?key=${encodeURIComponent(apiKey)}`;

      const geminiRes = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: {
            parts: [
              { text: `${BASE_SYSTEM_INSTRUCTION}\n\n${visitorContext}` },
            ],
          },
          contents,
          generationConfig: {
            temperature: 0.72,
            maxOutputTokens: 1200,
            responseMimeType: "application/json",
          },
        }),
      });

      if (geminiRes.ok) {
        data = await geminiRes.json();
        break;
      }

      lastStatus = geminiRes.status;
      const errText = await geminiRes.text();
      lastErrorSnippet = errText.slice(0, 220);
      console.error(`Gemini API error (${model}):`, lastStatus, errText);

      if (
        lastStatus === 401 ||
        lastStatus === 403 ||
        (lastStatus === 400 && /API_KEY_INVALID/i.test(errText))
      ) {
        break;
      }
    }

    if (!data) {
      return res.status(502).json({
        bubbles: [
          safeLanguage === "ar"
            ? `${
                safeName ? `يا ${safeName}،` : ""
              } واجهت انقطاعاً سريعاً في الاتصال — أرسل رسالتك مرة أخرى، أو اضغط على واتساب بالأسفل للرد الفوري من مستشارنا!`
            : `${
                safeName ? `${safeName}, I` : "I"
              } hit a quick connection snag — send that once more, or tap WhatsApp below for an instant reply from our lead advisor!`,
        ],
        suggestions:
          safeLanguage === "ar"
            ? ["حاول مرة أخرى", "التواصل عبر واتساب"]
            : ["Let's try again", "Connect on WhatsApp"],
        miniRoadmap: [],
        readyForHandoff: true,
        handoffHeadline:
          safeLanguage === "ar"
            ? "تخطَّ الانتظار — تواصل عبر واتساب"
            : "Skip the Wait — Chat on WhatsApp",
        debugStatus: lastStatus,
        debugError: lastErrorSnippet,
      });
    }

    const parts = data?.candidates?.[0]?.content?.parts || [];
    const rawText = parts
      .filter((p) => !p.thought && typeof p.text === "string")
      .map((p) => p.text)
      .join("")
      .trim();

    const structured = parseStructuredReply(rawText, safeName, safeLanguage);

    return res.status(200).json({
      ...structured,
      reply: structured.bubbles.join("\n\n"),
      configured: true,
    });
  } catch (error) {
    console.error("Chat API error:", error);
    return res.status(500).json({
      bubbles: [
        safeLanguage === "ar"
          ? `${
              safeName ? `يا ${safeName}،` : ""
            } حدث خلل بسيط لدينا — اضغط على واتساب بالأسفل وسيتابع مستشارنا معك مباشرة!`
          : `${
              safeName ? `${safeName}, something` : "Something"
            } flickered on our end — tap WhatsApp below and our advisor will pick up right where we left off!`,
      ],
      suggestions: [],
      miniRoadmap: [],
      readyForHandoff: true,
      handoffHeadline:
        safeLanguage === "ar"
          ? "تواصل مباشرة عبر واتساب"
          : "Connect Directly on WhatsApp",
    });
  }
}