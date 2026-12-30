const SEEDED_CERTIFICATES = {
  BKPS38FY2: {
    certificateId: "BKPS38FY2",
    candidateName: "Dr Fatima Amer Jid Almahri",
    courseTitle: "Business Analyst using Power BI",
    grade: "Grade A",
    issueDate: "12-10-26",
    division: "Enterprise Division",
    certificateImage: "",
    status: "Verified",
  },
};

const MAX_IMAGE_CHARS = 950000; // ~700 KB binary cap for fast Upstash Redis storage

function getRedisConfig() {
  const url = (
    process.env.KV_REST_API_URL ||
    process.env.UPSTASH_REDIS_REST_URL ||
    ""
  ).replace(/\/+$/, "");
  const token =
    process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || "";
  return { url, token };
}

function normalizeCertId(raw) {
  return String(raw || "")
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9-]/g, "")
    .slice(0, 32);
}

function sanitizeCertificateImage(raw) {
  const value = String(raw || "").trim();
  if (!value) return "";

  if (
    /^data:image\/(png|jpeg|jpg|webp);base64,[A-Za-z0-9+/=]+$/i.test(value) &&
    value.length <= MAX_IMAGE_CHARS
  ) {
    return value;
  }

  if (
    (/^https:\/\/[^\s]+$/i.test(value) || /^\/certificates\/[^\s]+$/i.test(value)) &&
    value.length <= 500
  ) {
    return value;
  }

  return null;
}

async function getCertificateFromRedis(certId) {
  const { url, token } = getRedisConfig();
  if (!url || !token) return null;

  try {
    const key = `webhead:cert:${certId}`;
    const res = await fetch(`${url}/get/${encodeURIComponent(key)}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) return null;
    const data = await res.json();
    if (!data?.result) return null;

    const firstParse =
      typeof data.result === "string" ? JSON.parse(data.result) : data.result;
    return typeof firstParse === "string" ? JSON.parse(firstParse) : firstParse;
  } catch {
    return null;
  }
}

async function saveCertificateToRedis(record) {
  const { url, token } = getRedisConfig();
  if (!url || !token) {
    throw new Error("Redis storage is not configured in environment variables.");
  }

  const key = `webhead:cert:${record.certificateId}`;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(["SET", key, JSON.stringify(record)]),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || data?.error) {
    throw new Error(data?.error || "Failed to save certificate record.");
  }
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, max-age=0");

  // Public Lookup: GET /api/verify?id=BKPS38FY2
  if (req.method === "GET") {
    const certId = normalizeCertId(req.query?.id);
    if (!certId || certId.length < 4) {
      return res.status(400).json({
        valid: false,
        message: "Please enter a valid Certification ID.",
      });
    }

    const fromDb = await getCertificateFromRedis(certId);
    const certificate = fromDb || SEEDED_CERTIFICATES[certId] || null;

    if (!certificate) {
      return res.status(404).json({
        valid: false,
        message:
          "No matching certificate found. Please check the Certification ID and try again.",
      });
    }

    return res.status(200).json({
      valid: true,
      certificate,
    });
  }

  // Protected Admin Issue / Update Endpoint: POST /api/verify
  if (req.method === "POST") {
    const adminSecret = (process.env.CERT_ADMIN_SECRET || "").trim();
    const providedSecret = String(req.headers["x-admin-secret"] || "").trim();

    if (!adminSecret || providedSecret !== adminSecret) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized. Invalid or missing admin secret.",
      });
    }

    const {
      certificateId,
      candidateName,
      courseTitle,
      grade = "Grade A",
      issueDate,
      division = "Enterprise Division",
      certificateImage = "",
    } = req.body || {};

    const cleanId = normalizeCertId(certificateId);
    const cleanName = String(candidateName || "").trim().slice(0, 100);
    const cleanCourse = String(courseTitle || "").trim().slice(0, 140);
    const cleanGrade = String(grade || "Grade A").trim().slice(0, 40);
    const cleanDate = String(issueDate || "").trim().slice(0, 40);
    const cleanDivision = String(division || "Enterprise Division")
      .trim()
      .slice(0, 60);

    if (!cleanId || !cleanName || !cleanCourse || !cleanDate) {
      return res.status(400).json({
        success: false,
        message:
          "certificateId, candidateName, courseTitle, and issueDate are required.",
      });
    }

    const cleanImage = sanitizeCertificateImage(certificateImage);
    if (cleanImage === null) {
      return res.status(400).json({
        success: false,
        message:
          "Uploaded certificate image is invalid or too large. Please upload a PNG, JPG, or WebP image.",
      });
    }

    const record = {
      certificateId: cleanId,
      candidateName: cleanName,
      courseTitle: cleanCourse,
      grade: cleanGrade,
      issueDate: cleanDate,
      division: cleanDivision,
      certificateImage: cleanImage,
      status: "Verified",
    };

    try {
      await saveCertificateToRedis(record);
      return res.status(201).json({
        success: true,
        certificate: record,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message || "Unable to store certificate.",
      });
    }
  }

  return res.status(405).json({ error: "Method not allowed" });
}