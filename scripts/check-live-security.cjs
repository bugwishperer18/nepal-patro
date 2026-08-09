const https = require("node:https");

const baseUrl = process.env.BASE_URL || "https://nepal-patro.vercel.app";
const allowedOrigin = "https://nepal-patro.vercel.app";
const blockedOrigin = "https://example.com";

function fail(message) {
  throw new Error(message);
}

function assert(condition, message) {
  if (!condition) {
    fail(message);
  }
}

function request(method, targetUrl, headers = {}) {
  return new Promise((resolve, reject) => {
    const url = new URL(targetUrl);
    const req = https.request({
      method,
      hostname: url.hostname,
      path: `${url.pathname}${url.search}`,
      headers
    }, (res) => {
      const chunks = [];
      res.on("data", (chunk) => chunks.push(chunk));
      res.on("end", () => resolve({
        status: res.statusCode,
        headers: res.headers,
        body: Buffer.concat(chunks).toString("utf8")
      }));
    });
    req.setTimeout(12000, () => {
      req.destroy(new Error(`Timed out requesting ${targetUrl}`));
    });
    req.on("error", reject);
    req.end();
  });
}

function includes(value, expected) {
  return String(value || "").toLowerCase().includes(expected.toLowerCase());
}

async function main() {
  const home = await request("GET", `${baseUrl}/`);
  assert(home.status === 200, `home returned ${home.status}`);
  assert(includes(home.headers["strict-transport-security"], "max-age=63072000"), "HSTS header missing");
  assert(home.headers["x-content-type-options"] === "nosniff", "nosniff header missing");
  assert(home.headers["x-frame-options"] === "DENY", "X-Frame-Options DENY missing");
  assert(includes(home.headers["content-security-policy"], "frame-ancestors 'none'"), "CSP frame-ancestors missing");
  assert(home.headers["referrer-policy"] === "strict-origin-when-cross-origin", "Referrer-Policy mismatch");
  assert(home.headers["cross-origin-opener-policy"] === "same-origin", "COOP header missing");
  assert(home.headers["cross-origin-resource-policy"] === "same-origin", "CORP header missing");
  assert(includes(home.headers["permissions-policy"], "camera=()"), "Permissions-Policy missing");

  const allowed = await request("OPTIONS", `${baseUrl}/api/daily-data`, {
    Origin: allowedOrigin,
    "Access-Control-Request-Method": "GET"
  });
  assert(allowed.status === 204, `allowed CORS preflight returned ${allowed.status}`);
  assert(allowed.headers["access-control-allow-origin"] === allowedOrigin, "allowed CORS origin was not reflected");

  const blocked = await request("OPTIONS", `${baseUrl}/api/daily-data`, {
    Origin: blockedOrigin,
    "Access-Control-Request-Method": "GET"
  });
  assert(blocked.status === 403, `blocked CORS preflight returned ${blocked.status}`);
  assert(!blocked.headers["access-control-allow-origin"], "blocked CORS origin received allow-origin");

  const api = await request("GET", `${baseUrl}/api/daily-data`, { Origin: allowedOrigin });
  assert(api.status === 200, `API returned ${api.status}`);
  assert(api.headers["access-control-allow-origin"] === allowedOrigin, "API did not reflect allowed origin");
  assert(includes(api.headers["cache-control"], "public"), "API cache-control missing public cache policy");
  assert(api.headers["x-vercel-cache"], "API response missing Vercel cache status header");
  assert(api.headers["x-ratelimit-limit"], "API missing X-RateLimit-Limit");
  assert(api.headers["x-ratelimit-remaining"], "API missing X-RateLimit-Remaining");
  assert(api.headers["x-ratelimit-reset"], "API missing X-RateLimit-Reset");

  const badQuery = await request("GET", `${baseUrl}/api/daily-data?source=https://example.com`, { Origin: allowedOrigin });
  assert(badQuery.status === 400, `unsupported query returned ${badQuery.status}`);

  console.log(`Live security checks passed for ${baseUrl}`);
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
