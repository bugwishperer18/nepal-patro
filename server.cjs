// Runs the website on a plain Node.js host, such as Hostinger. Vercel does not use this file.
const crypto = require("node:crypto");
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const zlib = require("node:zlib");
const dailyData = require("./api/daily-data.js");
const securityHeaders = require("./vercel.json").headers[0].headers;

const pageFiles = new Set(["index.html", "styles.css", "app.js", "calculators.js", "service-worker.js", "manifest.webmanifest", "favicon.ico"]);
const pageFolders = new Set(["art", "build", "data", "fonts", "vendor"]);
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".png": "image/png",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2"
};
const compressible = new Set([".html", ".css", ".js", ".json", ".webmanifest", ".svg"]);

const files = new Map();

function findFile(pathname) {
  const name = pathname === "/" ? "index.html" : pathname.slice(1);
  if (files.has(name)) {
    return files.get(name);
  }
  const parts = name.split("/");
  const isPublic = parts.length === 1 ? pageFiles.has(name) : pageFolders.has(parts[0]);
  const type = types[path.extname(name)];
  if (!isPublic || !type || parts.some((part) => !part || part.startsWith(".") || part.includes("\\") || part.includes("\0"))) {
    return null;
  }
  try {
    const body = fs.readFileSync(path.join(__dirname, name));
    const file = {
      body,
      type,
      etag: `"${crypto.createHash("sha1").update(body).digest("base64url")}"`,
      small: compressible.has(path.extname(name)) ? zlib.brotliCompressSync(body) : null
    };
    files.set(name, file);
    return file;
  } catch {
    return null;
  }
}

function sendFile(request, response, file) {
  response.setHeader("Content-Type", file.type);
  response.setHeader("Cache-Control", "public, max-age=0, must-revalidate");
  response.setHeader("ETag", file.etag);
  if (file.small) {
    response.setHeader("Vary", "Accept-Encoding");
  }
  if (String(request.headers["if-none-match"] || "").includes(file.etag)) {
    response.statusCode = 304;
    response.end();
    return;
  }
  const useSmall = file.small && /\bbr\b/.test(request.headers["accept-encoding"] || "");
  if (useSmall) {
    response.setHeader("Content-Encoding", "br");
  }
  const body = useSmall ? file.small : file.body;
  response.setHeader("Content-Length", body.length);
  response.end(body);
}

// Vercel's network keeps the price answer for the time in s-maxage. This does the same here,
// so that visitors do not each send a new round of requests to the price sources.
let savedAnswer = null;

async function sendDailyData(request, response, url) {
  const canShare = ["GET", "HEAD"].includes(request.method) && !url.search && !request.headers.origin;
  if (canShare && savedAnswer && savedAnswer.until > Date.now()) {
    response.setHeader("Content-Type", "application/json; charset=utf-8");
    response.setHeader("Cache-Control", "no-store");
    response.setHeader("X-Price-Cache", "HIT");
    response.end(savedAnswer.body);
    return;
  }
  response.status = (code) => {
    response.statusCode = code;
    return response;
  };
  response.json = (value) => {
    const body = JSON.stringify(value);
    const seconds = Number(/s-maxage=(\d+)/.exec(response.getHeader("Cache-Control") || "")?.[1] || 0);
    if (canShare && response.statusCode === 200 && seconds) {
      savedAnswer = { body, until: Date.now() + seconds * 1000 };
      response.setHeader("Cache-Control", "no-store");
      response.setHeader("X-Price-Cache", "MISS");
    }
    response.setHeader("Content-Type", "application/json; charset=utf-8");
    response.end(body);
  };
  await dailyData(request, response);
}

const server = http.createServer(async (request, response) => {
  try {
    securityHeaders.forEach(({ key, value }) => response.setHeader(key, value));
    // A copy on Hostinger's free address must not compete with the real site in search results.
    if (/\.hostingersite\.com$/i.test(String(request.headers.host || "").split(":")[0])) {
      response.setHeader("X-Robots-Tag", "noindex, nofollow");
    }
    const url = new URL(request.url, "http://localhost");
    if (url.pathname === "/api/daily-data") {
      await sendDailyData(request, response, url);
      return;
    }
    const file = ["GET", "HEAD"].includes(request.method) ? findFile(decodeURIComponent(url.pathname)) : null;
    if (file) {
      sendFile(request, response, file);
      return;
    }
    response.statusCode = 404;
    response.setHeader("Content-Type", "text/plain; charset=utf-8");
    response.end("Not found");
  } catch (error) {
    console.error(error.message);
    if (!response.headersSent) {
      response.statusCode = 400;
    }
    response.end();
  }
});

server.listen(process.env.PORT || 3000);
