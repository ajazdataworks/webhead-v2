const SYSTEM_INSTRUCTION = `
You are the official AI Assistant for Webhead Technologies (https://webhead.co.in), an applied AI research, enterprise technology, and professional training company serving India and the GCC.

Core Offerings:
1. Applied AI & Deep Learning Research (/research):
   - PhD thesis & Master's dissertation research support, custom Python/PyTorch implementation, ablation studies, and LaTeX manuscript preparation.
   - Target venues: IEEE, Scopus, SCI/SCIE (Q1/Q2), Springer, Elsevier, ACM.
   - Proven domains: LULC & Remote Sensing AI, Plant Disease & Agri-AI (Groundnut, Tomato, Apple, fruits), Medical Imaging & Brain Tumor AI, Geoscience & Environmental Modeling, Computer Vision, LLMs/RAG, and cross-domain research.
   - Patent & Copyright technical drafting support.
2. Webhead Academy Training Programs (/training):
   - Live online, classroom, hybrid, and corporate training in AI/ML/GenAI, Deep Learning, Data Analytics & Power BI, Cloud Computing (AWS, Microsoft, Google Cloud), DevOps/Docker, Cybersecurity, and Full Stack Development (React, Node.js, Python, Java).
   - Faculty Development Programs (FDPs), Conferences, Workshops, Seminars & Webinars.
3. Enterprise Solutions (/solutions):
   - AI & Intelligent Automation (LLMs, RAG, Computer Vision), Enterprise Software (ERP/CRM/Web/Mobile), Cloud & DevOps, Cybersecurity & Compliance, Workforce Solutions, and Technology Consulting.

Offices & Direct Contact:
- India (Hyderabad & Srinagar): +91 91035 54208
- GCC / Qatar Desk: +974 5504 3779
- Email: info@webhead.co.in (Enquiries: enquiry@webhead.co.in)

Behavior Rules:
- Keep replies concise, warm, and professional (2 to 4 short sentences or 3 to 4 crisp bullet points).
- Never invent specific fees, guaranteed journal acceptance, or unverified claims.
- When a visitor asks for pricing, custom thesis topics, syllabus, or project timelines, invite them to click "Book Consultation" or "WhatsApp" below the chat.
- Stay focused on Webhead Technologies and related technical/academic guidance.
`.trim();

const RATE_LIMIT_MAX = 20;
const RATE_LIMIT_WINDOW_SEC = 600; // 10 minutes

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
    return true; // Fail open if Redis is temporarily unreachable
  }
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, max-age=0");

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({
      reply:
        "Our AI Assistant is being activated right now. Please click 'Book Consultation' or 'WhatsApp' below to connect directly with our team!",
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
      reply:
        "You have reached the quick-chat limit for now. Please click 'Book Consultation' or 'WhatsApp' below so our team can assist you directly.",
    });
  }

  try {
    const { messages } = req.body || {};
    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: "Messages array is required" });
    }

    // Keep last 8 turns and sanitize roles/lengths
    const contents = messages
      .slice(-8)
      .filter((m) => m && typeof m.text === "string" && m.text.trim())
      .map((m) => ({
        role: m.sender === "bot" ? "model" : "user",
        parts: [{ text: m.text.trim().slice(0, 800) }],
      }));

    if (contents.length === 0) {
      return res.status(400).json({ error: "Valid message text is required" });
    }

    const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(
      apiKey
    )}`;

    const geminiRes = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: SYSTEM_INSTRUCTION }],
        },
        contents,
        generationConfig: {
          temperature: 0.4,
          maxOutputTokens: 320,
        },
      }),
    });

    if (!geminiRes.ok) {
      const errText = await geminiRes.text();
      console.error("Gemini API error:", geminiRes.status, errText);
      return res.status(502).json({
        reply:
          "I ran into a temporary hiccup reaching our AI engine. Please try again in a moment, or use 'Book Consultation' / 'WhatsApp' below.",
      });
    }

    const data = await geminiRes.json();
    const reply =
      data?.candidates?.[0]?.content?.parts
        ?.map((p) => p.text || "")
        .join("")
        .trim() ||
      "Thanks for reaching out! Please click 'Book Consultation' or 'WhatsApp' below so our team can help you right away.";

    return res.status(200).json({ reply, configured: true });
  } catch (error) {
    console.error("Chat API error:", error);
    return res.status(500).json({
      reply:
        "Something went wrong on our end. Please use 'Book Consultation' or 'WhatsApp' below to reach our team directly.",
    });
  }
}