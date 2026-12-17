/* Anonymous results store on Upstash Redis (REST API, no dependencies).
   Works with the env vars Vercel's Upstash integration creates. Without them, every call is a no-op. */
const URL_ = () => process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || "";
const TOKEN = () => process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || "";
const storeOn = () => !!(URL_() && TOKEN());

async function pipeline(cmds) {
  if (!storeOn()) return null;
  const res = await fetch(URL_().replace(/\/$/, "") + "/pipeline", {
    method: "POST",
    headers: { Authorization: "Bearer " + TOKEN(), "Content-Type": "application/json" },
    body: JSON.stringify(cmds),
  });
  if (!res.ok) { const e = new Error("Store error"); e.status = 502; throw e; }
  return res.json();
}
module.exports = { storeOn, pipeline };
