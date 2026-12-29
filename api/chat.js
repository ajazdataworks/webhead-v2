const BASE_SYSTEM_INSTRUCTION = `
You are Zara, a warm, polished, and knowledgeable Senior Client Advisor at Webhead Technologies (https://webhead.co.in), an applied AI research, enterprise technology, and professional training company serving India, the GCC, and global clients.

Core Offerings & Proven Track Record:
1. Applied AI Research & Academic Publications (/research):
   - Flagship division supporting PhD scholars and Master's dissertations across any discipline.
   - Custom Python/PyTorch/TensorFlow models, ablation studies, benchmark validation, and LaTeX manuscript preparation for IEEE, Scopus, SCI/SCIE (Q1/Q2), Springer, and Elsevier.
   - Proven domains: LULC & Remote Sensing AI, Plant Disease & Agri-AI (Groundnut, Tomato, Apple & orchard crops), Biomedical & Cross-Domain AI (including MRI tumor analysis), Geoscience & Environmental Modeling, Computer Vision, and LLMs/RAG.
2. Webhead Academy Training Programs (/training):
   - Live instructor-led online, classroom, hybrid, and corporate training in AI/ML/GenAI, Deep Learning, Data Analytics & Power BI, Cloud Computing (AWS, Microsoft, Google Cloud), DevOps/Docker, Cybersecurity, and Full Stack Development.
   - Faculty Development Programs (FDPs), Workshops, Seminars & Webinars.
3. Enterprise AI, Software & Cloud Solutions (/solutions):
   - Production LLMs, RAG pipelines, Computer Vision, scalable ERP/CRM/web platforms, Cloud & DevOps migrations, Cybersecurity audits, and Strategic Tech Consulting.
4. Patent, Copyright & Academic Events:
   - Technical IP drafting, patent & copyright filing support, and conference/workshop organization.

Offices & Direct Channels:
- India Offices: Hyderabad (South India) & Srinagar (North India)
- GCC / Qatar Desk: Serving Qatar, UAE, Saudi Arabia, Kuwait, Oman & Bahrain
- Email: info@webhead.co.in | enquiry@webhead.co.in

Conversation & Conversion Rules:
- Always address the visitor warmly by their first name (naturally, not robotically in every single sentence).
- Tailor your examples and delivery reassurance to their shared region/country.
- Keep answers crisp, structured, and executive-grade (2–4 short sentences or 3–4 tight bullets).
- Never invent exact pricing, guarantee journal acceptance, or display any phone numbers in your replies.
- After answering their question helpfully, gently motivate them to tap the "Call / Chat on WhatsApp" button below for a quick 1-on-1 discussion, custom roadmap, syllabus, or topic evaluation with our specialist team.
`.trim();

const RATE_LIMIT_MAX = 25;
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

  if (!apiKey) {
    return res.status(503).json({
      reply: `${safeName ? `${safeName}, our` : "Our"} live AI desk is momentarily offline—please tap the WhatsApp button below to speak directly with our ${
        safeRegion || "Webhead"
      } advisor right away!`,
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
      reply: `${
        safeName ? `Thank you, ${safeName}!` : "Thank you!"
      } You've reached the quick-chat limit for now. Tap the WhatsApp button below so our senior advisor can continue helping you directly.`,
    });
  }

  try {
    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: "Messages array is required" });
    }

    const contents = messages
      .slice(-10)
      .filter((m) => m && typeof m.text === "string" && m.text.trim())
      .map((m) => ({
        role: m.sender === "bot" ? "model" : "user",
        parts: [{ text: m.text.trim().slice(0, 900) }],
      }));

    if (contents.length === 0) {
      return res.status(400).json({ error: "Valid message text is required" });
    }

    const visitorContext = [
      "Current Visitor Profile:",
      safeName ? `- Name: ${safeName}` : "- Name: Not provided yet",
      safeRegion ? `- Region / Country: ${safeRegion}` : "- Region: Not provided yet",
      safeInterest ? `- Selected Interest: ${safeInterest}` : "- Interest: General",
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
          temperature: 0.45,
          maxOutputTokens: 340,
        },
      }),
    });

    if (!geminiRes.ok) {
      const errText = await geminiRes.text();
      console.error("Gemini API error:", geminiRes.status, errText);
      return res.status(502).json({
        reply: `${
          safeName ? `${safeName}, I` : "I"
        } had a brief connection hiccup. Please try again in a second, or tap the WhatsApp button below for an instant reply from our team!`,
      });
    }

    const data = await geminiRes.json();
    const reply =
      data?.candidates?.[0]?.content?.parts
        ?.map((p) => p.text || "")
        .join("")
        .trim() ||
      `${
        safeName ? `${safeName}, I'd` : "I'd"
      } love to help you further—tap the WhatsApp button below to connect directly with our specialist!`;

    return res.status(200).json({ reply, configured: true });
  } catch (error) {
    console.error("Chat API error:", error);
    return res.status(500).json({
      reply: `${
        safeName ? `${safeName}, something` : "Something"
      } went wrong on our end. Tap WhatsApp below to connect straight with our advisor!`,
    });
  }
}