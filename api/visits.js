const COUNTER_KEY = "webhead:site:visits";
// Optional: add previous site visits here if migrating from an older counter
const BASE_OFFSET = 0;

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, max-age=0");

  if (req.method !== "GET" && req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const redisUrl = (
    process.env.KV_REST_API_URL ||
    process.env.UPSTASH_REDIS_REST_URL ||
    ""
  ).replace(/\/+$/, "");

  const redisToken =
    process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

  // Safe fallback if Redis env vars are not configured yet
  if (!redisUrl || !redisToken) {
    return res.status(200).json({ count: null, configured: false });
  }

  try {
    const command = req.method === "POST" ? "incr" : "get";
    const response = await fetch(
      `${redisUrl}/${command}/${encodeURIComponent(COUNTER_KEY)}`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${redisToken}`,
        },
      }
    );

    if (!response.ok) {
      throw new Error(`Redis error: ${response.status}`);
    }

    const data = await response.json();
    const rawCount = Number(data?.result ?? 0);
    const total = Number.isFinite(rawCount)
      ? rawCount + BASE_OFFSET
      : BASE_OFFSET;

    return res.status(200).json({ count: total, configured: true });
  } catch (error) {
    console.error("Visitor counter error:", error);
    return res.status(500).json({ count: null, error: "Counter unavailable" });
  }
}