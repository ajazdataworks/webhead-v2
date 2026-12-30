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

function generateAutoCertId() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let suffix = "";
  for (let i = 0; i < 6; i += 1) {
    suffix += chars[Math.floor(Math.random() * chars.length)];
  }
  const yy = String(new Date().getFullYear()).slice(-2);
  return `WH${yy}${suffix}`;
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

  // POST (Create / Auto-Generate ID) or PUT (Edit Existing Certificate)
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

    let cleanId = normalizeCertId(certificateId);

    if (req.method === "PUT" && cleanId.length < 4) {
      return res.status(400).json({
        success: false,
        message: "Valid Certificate ID is required to update a certificate.",
      });
    }

    if (!cleanId) {
      for (let attempt = 0; attempt < 6; attempt += 1) {
        const candidateId = generateAutoCertId();
        const exists =
          Boolean(SEEDED_CERTIFICATES[candidateId]) ||
          Boolean(await getCertificateFromRedis(candidateId));
        if (!exists) {
          cleanId = candidateId;
          break;
        }
      }
      if (!cleanId) {
        cleanId = generateAutoCertId();
      }
    }

    const existing =
      (await getCertificateFromRedis(cleanId)) ||
      SEEDED_CERTIFICATES[cleanId] ||
      null;
    const nowIso = new Date().toISOString();

    const record = {
      certificateId: cleanId,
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
      createdAt: existing?.createdAt || nowIso,
      updatedAt: nowIso,
    };

    try {
      await saveCertificateToRedis(record);
      return res.status(existing ? 200 : 201).json({
        success: true,
        updated: Boolean(existing),
        certificate: record,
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