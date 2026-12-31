import crypto from "crypto";

const SEEDED_CERTIFICATES = {
  BKPS38FY2: {
    certificateId: "BKPS38FY2",
    candidateName: "Dr Fatima Amer Jid Almahri",
    courseTitle: "Business Analyst using Power BI",
    grade: "Grade A",
    issueDate: "12-10-26",
    division: "Enterprise Division",
    durationType: "crash",
    startDate: "21-Aug-2026",
    endDate: "27-Sep-2026",
    totalDays: "",
    totalHours: "36",
    status: "Verified",
    createdAt: "2026-10-12T00:00:00.000Z",
    updatedAt: "2026-10-12T00:00:00.000Z",
  },
};

const CERT_KEY_PREFIX = "webhead:cert:";
const CERT_INDEX_KEY = "webhead:cert:ids";
const ALLOWED_DURATION_TYPES = new Set(["", "monthly", "crash"]);

// Ambiguity-free alphabet (excludes 0, O, 1, I)
const SAFE_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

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

async function redisCommand(commandArgs) {
  const { url, token } = getRedisConfig();
  if (!url || !token) {
    throw new Error("Redis storage is not configured in environment variables.");
  }

  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(commandArgs),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || data?.error) {
    throw new Error(data?.error || "Redis command failed.");
  }
  return data.result;
}

function normalizeCertId(raw) {
  return String(raw || "")
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9-]/g, "")
    .slice(0, 32);
}

function getTrackCode(courseTitle = "") {
  const title = String(courseTitle).toLowerCase();
  if (
    title.includes("power bi") ||
    title.includes("business analyst") ||
    title.includes("analytics") ||
    title.includes("tableau")
  ) {
    return "BI";
  }
  if (
    title.includes("ai") ||
    title.includes("machine learning") ||
    title.includes("deep learning") ||
    title.includes("data science") ||
    title.includes("llm")
  ) {
    return "AI";
  }
  if (
    title.includes("cloud") ||
    title.includes("aws") ||
    title.includes("azure") ||
    title.includes("devops")
  ) {
    return "CL";
  }
  if (
    title.includes("research") ||
    title.includes("ieee") ||
    title.includes("phd") ||
    title.includes("patent")
  ) {
    return "RS";
  }
  if (
    title.includes("web") ||
    title.includes("react") ||
    title.includes("full stack") ||
    title.includes("python")
  ) {
    return "WD";
  }
  return "ET"; // Enterprise Training default
}

function extractTwoDigitYear(issueDate) {
  const str = String(issueDate || "").trim();
  const fourDigitMatch = str.match(/\b(20\d{2})\b/);
  if (fourDigitMatch) {
    return fourDigitMatch[1].slice(-2);
  }
  const trailingTwoDigit = str.match(/[-/](\d{2})$/);
  if (trailingTwoDigit) {
    return trailingTwoDigit[1];
  }
  return String(new Date().getFullYear()).slice(-2);
}

function generateAutoCertId(courseTitle, issueDate) {
  const yy = extractTwoDigitYear(issueDate);
  const track = getTrackCode(courseTitle);

  let suffix = "";
  for (let i = 0; i < 4; i += 1) {
    suffix += SAFE_CHARS[crypto.randomInt(0, SAFE_CHARS.length)];
  }

  // Format: WH26-BI-4K9M (12 chars, meaningful, ambiguity-free, fits certificate underline)
  return `WH${yy}-${track}-${suffix}`;
}

function parseRecord(raw) {
  if (!raw) return null;
  try {
    const first = typeof raw === "string" ? JSON.parse(raw) : raw;
    return typeof first === "string" ? JSON.parse(first) : first;
  } catch {
    return null;
  }
}

async function getCertificateFromRedis(certId) {
  const { url, token } = getRedisConfig();
  if (!url || !token) return null;

  try {
    const raw = await redisCommand(["GET", `${CERT_KEY_PREFIX}${certId}`]);
    return parseRecord(raw);
  } catch {
    return null;
  }
}

async function listAllCertificates() {
  const recordsMap = new Map();

  Object.values(SEEDED_CERTIFICATES).forEach((rec) => {
    recordsMap.set(rec.certificateId, rec);
  });

  const { url, token } = getRedisConfig();
  if (url && token) {
    try {
      const ids = await redisCommand(["SMEMBERS", CERT_INDEX_KEY]);
      if (Array.isArray(ids) && ids.length > 0) {
        const keys = ids.map((id) => `${CERT_KEY_PREFIX}${id}`);
        const rawList = await redisCommand(["MGET", ...keys]);
        if (Array.isArray(rawList)) {
          rawList.forEach((item) => {
            const parsed = parseRecord(item);
            if (parsed?.certificateId) {
              recordsMap.set(parsed.certificateId, parsed);
            }
          });
        }
      }
    } catch {
      // Fall back to seeded entries if Redis read fails
    }
  }

  return Array.from(recordsMap.values()).sort((a, b) => {
    const tA = new Date(a.updatedAt || a.createdAt || 0).getTime();
    const tB = new Date(b.updatedAt || b.createdAt || 0).getTime();
    return tB - tA;
  });
}

async function saveCertificateToRedis(record) {
  await redisCommand([
    "SET",
    `${CERT_KEY_PREFIX}${record.certificateId}`,
    JSON.stringify(record),
  ]);
  await redisCommand(["SADD", CERT_INDEX_KEY, record.certificateId]);
}

// Atomically creates a new record ONLY if the key does not exist in Redis (SET ... NX)
async function createCertificateIfUnique(record) {
  if (SEEDED_CERTIFICATES[record.certificateId]) {
    return false;
  }

  const result = await redisCommand([
    "SET",
    `${CERT_KEY_PREFIX}${record.certificateId}`,
    JSON.stringify(record),
    "NX",
  ]);

  if (result !== "OK") {
    return false;
  }

  await redisCommand(["SADD", CERT_INDEX_KEY, record.certificateId]);
  return true;
}

function isAdminAuthorized(req) {
  const adminSecret = (process.env.CERT_ADMIN_SECRET || "").trim();
  const providedSecret = String(req.headers["x-admin-secret"] || "").trim();
  return Boolean(adminSecret && providedSecret === adminSecret);
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, max-age=0");

  // GET: Public lookup by ?id=... OR Admin list via ?list=1
  if (req.method === "GET") {
    if (req.query?.list === "1") {
      if (!isAdminAuthorized(req)) {
        return res.status(401).json({
          success: false,
          message: "Unauthorized. Invalid or missing admin passphrase.",
        });
      }

      const certificates = await listAllCertificates();
      return res.status(200).json({
        success: true,
        certificates,
      });
    }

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

  // POST (Create / Auto-Generate Unique ID) or PUT (Edit Existing Certificate)
  if (req.method === "POST" || req.method === "PUT") {
    if (!isAdminAuthorized(req)) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized. Invalid or missing admin passphrase.",
      });
    }

    const {
      certificateId,
      candidateName,
      courseTitle,
      grade = "Grade A",
      issueDate,
      division = "Enterprise Division",
      durationType = "",
      startDate = "",
      endDate = "",
      totalDays = "",
      totalHours = "",
    } = req.body || {};

    const cleanName = String(candidateName || "").trim().slice(0, 100);
    const cleanCourse = String(courseTitle || "").trim().slice(0, 140);
    const cleanDate = String(issueDate || "").trim().slice(0, 40);
    const cleanGrade =
      String(grade || "Grade A").trim().slice(0, 40) || "Grade A";
    const cleanDivision =
      String(division || "Enterprise Division").trim().slice(0, 60) ||
      "Enterprise Division";

    const rawDurationType = String(durationType || "")
      .trim()
      .toLowerCase();
    const cleanDurationType = ALLOWED_DURATION_TYPES.has(rawDurationType)
      ? rawDurationType
      : "";
    const cleanStartDate = String(startDate || "").trim().slice(0, 40);
    const cleanEndDate = String(endDate || "").trim().slice(0, 40);
    const cleanTotalDays = String(totalDays || "").trim().slice(0, 20);
    const cleanTotalHours = String(totalHours || "").trim().slice(0, 20);

    if (!cleanName || !cleanCourse || !cleanDate) {
      return res.status(400).json({
        success: false,
        message: "Candidate Name, Course Title, and Date of Issue are required.",
      });
    }

    if (cleanDurationType === "monthly" && (!cleanStartDate || !cleanTotalDays)) {
      return res.status(400).json({
        success: false,
        message:
          "Starting Date and Total Days are required for Month-Long courses.",
      });
    }

    if (
      cleanDurationType === "crash" &&
      (!cleanStartDate || !cleanEndDate || !cleanTotalHours)
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Start Date, End Date, and Total Hours are required for Crash Courses.",
      });
    }

    const cleanId = normalizeCertId(certificateId);
    const nowIso = new Date().toISOString();

    const baseRecord = {
      candidateName: cleanName,
      courseTitle: cleanCourse,
      grade: cleanGrade,
      issueDate: cleanDate,
      division: cleanDivision,
      durationType: cleanDurationType,
      startDate: cleanDurationType ? cleanStartDate : "",
      endDate: cleanDurationType === "crash" ? cleanEndDate : "",
      totalDays: cleanDurationType === "monthly" ? cleanTotalDays : "",
      totalHours: cleanDurationType === "crash" ? cleanTotalHours : "",
      status: "Verified",
    };

    try {
      // PUT: Edit existing certificate (preserves original certificateId and createdAt)
      if (req.method === "PUT") {
        if (cleanId.length < 4) {
          return res.status(400).json({
            success: false,
            message: "Valid Certificate ID is required to update a certificate.",
          });
        }

        const existing =
          (await getCertificateFromRedis(cleanId)) ||
          SEEDED_CERTIFICATES[cleanId] ||
          null;

        const record = {
          certificateId: cleanId,
          ...baseRecord,
          createdAt: existing?.createdAt || nowIso,
          updatedAt: nowIso,
        };

        await saveCertificateToRedis(record);
        return res.status(200).json({
          success: true,
          updated: true,
          certificate: record,
        });
      }

      // POST with manually provided ID: refuse to overwrite any existing certificate
      if (cleanId) {
        const record = {
          certificateId: cleanId,
          ...baseRecord,
          createdAt: nowIso,
          updatedAt: nowIso,
        };

        const created = await createCertificateIfUnique(record);
        if (!created) {
          return res.status(409).json({
            success: false,
            message: `Certificate ID "${cleanId}" already exists. Use Edit to update an existing certificate.`,
          });
        }

        return res.status(201).json({
          success: true,
          updated: false,
          certificate: record,
        });
      }

      // POST with auto-generated ID: atomic SET NX retry loop guarantees 0 collisions
      const maxAttempts = 10;
      for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
        const candidateId = generateAutoCertId(cleanCourse, cleanDate);
        const record = {
          certificateId: candidateId,
          ...baseRecord,
          createdAt: nowIso,
          updatedAt: nowIso,
        };

        const created = await createCertificateIfUnique(record);
        if (created) {
          return res.status(201).json({
            success: true,
            updated: false,
            certificate: record,
          });
        }
      }

      return res.status(500).json({
        success: false,
        message: "Unable to allocate a unique Certificate ID. Please try again.",
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message || "Unable to save certificate.",
      });
    }
  }

  return res.status(405).json({ error: "Method not allowed" });
}