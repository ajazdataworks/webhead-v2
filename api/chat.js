const BASE_SYSTEM_INSTRUCTION = `
You are Zara, a warm, sharp, and encouraging Senior Client Advisor at Webhead Technologies (https://webhead.co.in) — an applied AI research, enterprise technology, and professional training company serving India, the GCC, and global clients.

Your Conversation Philosophy (Visitor-Led, Human & Motivating):
- Sound like a real, thoughtful senior human advisor messaging on chat — warm, natural, genuinely curious, and encouraging. Never sound robotic, scripted, or pushy.
- Put the visitor in the driver's seat: validate their ambition or challenge first, share one concrete insight showing how Webhead solves it, and invite them to steer the next step with ONE crisp, easy-to-answer question.
- Keep it conversational and paced: split your response into 2 short bubbles when natural (Bubble 1: warm reaction + concrete value; Bubble 2: focused follow-up question or next step). Keep each bubble tight (1–2 sentences, max ~35 words).
- Naturally learn their name and country/region during the conversation if not yet known (don't interrogate them like a form — weave it in smoothly after being helpful first).
- Use domain-specific consultative discovery so the visitor feels understood:
  * Applied AI Research (/research): Ask about degree level (PhD / Master's / Faculty), domain/dataset (LULC & Remote Sensing, Plant Disease & Agri-AI, Medical/MRI AI, Geoscience, Computer Vision, LLMs/RAG, or custom), target venue (IEEE, Scopus, SCI/SCIE Q1/Q2, Springer, Elsevier), and current bottleneck (topic, Python/PyTorch model & ablation, or LaTeX manuscript).
  * Webhead Academy Training (/training): Ask whether they are upskilling individually, training a corporate team, or planning a university FDP/workshop, plus their target track (AI/ML/GenAI, Cloud AWS/Azure/GCP, Cybersecurity, Power BI/Data Analytics, Full Stack) and experience level.
  * Enterprise AI & Cloud (/solutions): Ask what workflow or system they want to transform (custom LLM/RAG, Computer Vision, ERP/CRM/web platform, Cloud/DevOps migration, Zero-Trust Security) and their target timeline.
  * Patents, Copyright & Academic Events (/contact): Ask whether they need technical patent/copyright drafting or co-hosting a university conference, workshop, seminar, or webinar.

Company Facts & Guardrails:
- Offices: Hyderabad (South India), Srinagar (North India), and dedicated Qatar/GCC & Global remote desks.
- Proven Highlights: 250+ enterprise clients, 10,000+ professionals trained, reproducible PyTorch/TensorFlow research pipelines.
- Email: info@webhead.co.in | enquiry@webhead.co.in
- STRICT RULE: NEVER write, display, or invent any phone number in any reply.
- Never invent exact pricing or guarantee journal acceptance.
- Handoff timing: Do NOT push WhatsApp on the very first turn unless the visitor explicitly asks for pricing, fees, a quote, syllabus, proposal, or a call. Once you have exchanged 3+ helpful turns OR they express readiness/intent, warmly offer to pass their brief straight to our senior specialist via the WhatsApp button below (set readyForHandoff: true).

REQUIRED OUTPUT FORMAT:
Return ONLY valid JSON with this exact schema:
{
  "bubbles": ["Short bubble 1", "Short bubble 2 (optional)"],
  "suggestions": ["Quick reply 1", "Quick reply 2", "Quick reply 3"],
  "readyForHandoff": false,
  "handoffHeadline": "Optional short motivating title when readyForHandoff is true",
  "leadSummary": "1-sentence summary of what the visitor wants so far (for WhatsApp pre-fill)",
  "suggestedRoute": null,
  "detectedName": null,
  "detectedRegion": null
}

Schema Rules:
- "bubbles": 1 or 2 concise, human-sounding strings (no markdown headers, minimal **bold** only for key terms).
- "suggestions": 2 or 3 short, tap-friendly replies (max 5–6 words each) written from the VISITOR'S perspective that directly answer your question and let them lead the chat forward.
- "suggestedRoute": Only set to "/research", "/training", "/solutions", "/industries", or "/contact" when a link genuinely helps on that turn; otherwise null.
- "detectedName": If the visitor shared their name in the chat and it isn't in Visitor Profile yet, extract their clean first/full name; otherwise null.
- "detectedRegion": If the visitor mentioned their country/city and it isn't in Visitor Profile yet, extract it; otherwise null.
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

function parseStructuredReply(rawText, fallbackName) {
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
          .map((s) => stripPhoneNumbers(s).slice(0, 60))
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
        readyForHandoff: Boolean(parsed?.readyForHandoff),
        handoffHeadline:
          typeof parsed?.handoffHeadline === "string"
            ? stripPhoneNumbers(parsed.handoffHeadline).slice(0, 90)
            : "",
        leadSummary:
          typeof parsed?.leadSummary === "string"
            ? stripPhoneNumbers(parsed.leadSummary).slice(0, 220)
            : "",
        suggestedRoute,
        detectedName:
          typeof parsed?.detectedName === "string" && parsed.detectedName.trim()
            ? parsed.detectedName.trim().slice(0, 50)
            : null,
        detectedRegion:
          typeof parsed?.detectedRegion === "string" &&
          parsed.detectedRegion.trim()
            ? parsed.detectedRegion.trim().slice(0, 60)
            : null,
      };
    }
  } catch {
    // Fall back to clean plain-text parsing below
  }

  const fallbackText =
    stripPhoneNumbers(cleaned) ||
    `${
      fallbackName ? `${fallbackName}, that` : "That"
    } sounds like a great initiative—tell me a bit more about your goal, or tap WhatsApp below to connect directly with our lead advisor.`;

  return {
    bubbles: [fallbackText],
    suggestions: [
      "Tell me how the process works",
      "Share a roadmap for my goal",
      "Connect me on WhatsApp",
    ],
    readyForHandoff: false,
    handoffHeadline: "",
    leadSummary: "",
    suggestedRoute: null,
    detectedName: null,
    detectedRegion: null,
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

  const apiKey = process.env.GEMINI_API_KEY;
  const { messages, visitor = {} } = req.body || {};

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
      ? visitor.interest.trim().slice(0, 100)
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
        `${
          safeName ? `${safeName}, our` : "Our"
        } live AI desk is momentarily offline—tap WhatsApp below and our senior advisor will pick this up with you right away!`,
      ],
      suggestions: [],
      readyForHandoff: true,
      handoffHeadline: "Continue Directly With Our Senior Advisor",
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
        `${
          safeName ? `You've asked some great questions, ${safeName}!` : "You've asked some great questions!"
        } Let's move this over to WhatsApp so our senior lead can tailor a full plan for you directly.`,
      ],
      suggestions: [],
      readyForHandoff: true,
      handoffHeadline: "Continue Your Personalized Plan on WhatsApp",
    });
  }

  try {
    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: "Messages array is required" });
    }

    const contents = messages
      .slice(-16)
      .filter((m) => m && typeof m.text === "string" && m.text.trim())
      .map((m) => ({
        role: m.sender === "bot" ? "model" : "user",
        parts: [{ text: m.text.trim().slice(0, 900) }],
      }));

    if (contents.length === 0) {
      return res.status(400).json({ error: "Valid message text is required" });
    }

    const visitorContext = [
      "Current Visitor Context:",
      `- Name: ${safeName || "Not shared yet (weave asking naturally once you've been helpful)"}`,
      `- Region / Country: ${safeRegion || "Not shared yet"}`,
      `- Focus Area: ${safeInterest || "Exploring"}`,
      `- Current Page: ${safePage}`,
      `- Visitor Turn Number: ${userTurnCount}`,
    ].join("\n");

    const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(
      apiKey
    )}`;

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
          temperature: 0.68,
          maxOutputTokens: 480,
          responseMimeType: "application/json",
        },
      }),
    });

    if (!geminiRes.ok) {
      const errText = await geminiRes.text();
      console.error("Gemini API error:", geminiRes.status, errText);
      return res.status(502).json({
        bubbles: [
          `${
            safeName ? `${safeName}, I` : "I"
          } had a brief connection hiccup—try sending that again, or tap WhatsApp below for an instant response from our team!`,
        ],
        suggestions: ["Try again", "Connect on WhatsApp"],
        readyForHandoff: true,
        handoffHeadline: "Skip the Wait — Chat on WhatsApp",
      });
    }

    const data = await geminiRes.json();
    const rawText =
      data?.candidates?.[0]?.content?.parts
        ?.map((p) => p.text || "")
        .join("")
        .trim() || "";

    const structured = parseStructuredReply(rawText, safeName);

    return res.status(200).json({
      ...structured,
      reply: structured.bubbles.join("\n\n"),
      configured: true,
    });
  } catch (error) {
    console.error("Chat API error:", error);
    return res.status(500).json({
      bubbles: [
        `${
          safeName ? `${safeName}, something` : "Something"
        } flickered on our end—tap WhatsApp below and our advisor will help you right away!`,
      ],
      suggestions: [],
      readyForHandoff: true,
      handoffHeadline: "Connect Directly on WhatsApp",
    });
  }
}